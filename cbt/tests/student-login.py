# Run with Playwright and a local URL. All Supabase endpoints are intercepted.
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':375,'height':810})
 page.set_default_timeout(9500)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 actions=[]
 user=dict(id='abc',email='example@example.org',identities=[])
 def auth(r):
  path=r.request.url.split('?')[0].split('/')[-1]
  if path=='settings':return r.fulfill(json={'external':{'google':False}})
  actions.append(path)
  if path=='signup':return r.fulfill(status=429,json={'code':429,'error_code':'over_email_send_rate_limit','msg':'email limit'})
  if path=='token':
   if actions.count(path)==1:return r.fulfill(status=400,json={'code':400,'error_code':'invalid_credentials','msg':'Invalid login credentials'})
   return r.fulfill(json={'access_token':'fake','token_type':'bearer','expires_in':3600,'refresh_token':'fake','user':user})
  r.fulfill(json=user if path=='user' else {})
 page.route('https://cdn.jsdelivr.net/**',lambda r:r.abort())
 page.route('**/auth/v1/**',auth)
 waiting=[]
 def rest(r):
  if 'cbt_chapters' in r.request.url:
   if not waiting:waiting.append(r);return
   return r.fulfill(json=[{'chapter':'Numbers','available':12}])
  r.fulfill(json=[])
 page.route('**/rest/v1/**',rest)
 page.goto(sys.argv[1],wait_until='domcontentloaded')
 page.wait_for_selector('#email')
 assert not page.locator('#chapters label').count()
 page.fill('#email',user['email'])
 page.fill('#password','test12345')
 page.click('#submitAuth')
 page.wait_for_selector('#authStatus[data-error=true]')
 assert ('incorrect' if len(actions)==1 else 'email limit') in page.inner_text('#authStatus')
 page.click('[data-mode=signup]')
 page.fill('#password','test12345')
 page.click('#submitAuth')
 page.wait_for_selector('#authStatus[data-error=true]')
 assert ('incorrect' if len(actions)==1 else 'email limit') in page.inner_text('#authStatus')
 page.click('[data-mode=signin]')
 for mode in ['resend','reset']:
  page.click('[data-mode='+mode+']')
  page.click('#submitAuth')
  page.wait_for_selector('#password')
 page.fill('#password','test12345')
 page.click('#submitAuth')
 page.wait_for_selector('#logout')
 page.wait_for_selector('#chapters label')
 assert actions==['token','signup','resend','recover','token'],actions
 assert not errors,errors
 waiting[0].fulfill(json=[])
 print('Sign-in passed')
 page.goto(sys.argv[1]+'#access_token=demo&refresh_token=fake&expires_in=3600&token_type=bearer&type=recovery')
 page.reload(wait_until='domcontentloaded')
 page.wait_for_selector('#submitAuth:has-text("Save password")')
 page.fill('#password','test98765')
 page.click('#submitAuth')
 page.wait_for_selector('#login',state='hidden')
 assert not errors,errors
 print('Recovery passed')
 # Simulate a signup callback and a fresh Google authorization.
 from urllib.parse import urlsplit,parse_qs
 url=urlsplit(sys.argv[1])
 origin=url.scheme+'://'+url.netloc
 page.evaluate("localStorage.removeItem('dma-student')")
 page.goto(origin+'/?confirm#access_token=confirmed&refresh_token=fake&expires_in=3600&token_type=bearer&type=signup')
 page.wait_for_selector('#authStatus:has-text("Email confirmed")')
 assert page.url==origin+'/cbt/'
 page.evaluate("localStorage.removeItem('dma-student')")
 page.route('**/auth/v1/settings',lambda r:r.fulfill(json={'external':{'google':True}}))
 page.route('**/auth/v1/authorize?**',lambda r:r.fulfill(body='Mock Google authorization'))
 page.reload(wait_until='domcontentloaded')
 page.click('#google')
 page.wait_for_url('**/auth/v1/authorize?**')
 params=parse_qs(urlsplit(page.url).query)
 assert params['provider']==['google'] and params['redirect_to']==[origin+'/cbt/']
 print('Email return and Google authorization passed')
