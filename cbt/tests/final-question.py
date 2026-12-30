"""Run with Playwright and the URL of the CBT page. All exam calls are mocked."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':375,'height':810})
    page.set_default_timeout(8000)
    page.add_init_script("""localStorage.setItem('dma-student', JSON.stringify({
        access_token:'mock',refresh_token:'mock',expires_at:4000000000,user:{id:'mock'}}))""")
    page.route('https://cdn.jsdelivr.net/**', lambda r:r.abort())
    submissions = []
    def serve(route):
        path = route.request.url.split('?')[0].split('/')[-1]
        data = {'cbt_attempts':[{'id':'test'}],'cbt_tests':[],'cbt_chapters':[]}
        if path == 'cbt_sync':
            submit = route.request.post_data_json.get('p_submit',False)
            if submit:
                submissions.append(True)
            data[path] = dict(revision=1,now='2026-01-01T00:00Z',deadline='2026-01-01T00:10Z',
                              submitted=submit,score=0,max=20,
                              items=[dict(position=i,format='TF',html='Question') for i in range(1,6)])
        route.fulfill(json=data.get(path,[]))
    page.route('**/rest/v1/**',serve)
    page.goto(sys.argv[1],wait_until='domcontentloaded')
    page.get_by_text('Resume practice',exact=True).click()
    page.click('#launch')
    for i in range(4):
        page.get_by_text('Save & Next',exact=True).click()
    page.click('#mark')
    assert page.inner_text('#progress')=='5 / 5' and not submissions
    page.once('dialog',lambda d:d.dismiss())
    page.get_by_text('Submit test',exact=True).click()
    assert page.inner_text('#progress')=='5 / 5' and not submissions
    page.click('#prev')
    assert page.inner_text('#progress')=='4 / 5'
    page.click('#next')
    page.once('dialog',lambda d:d.accept())
    page.click('#next')
    page.wait_for_selector('#result')
    assert len(submissions)==1
    print('Final question passed')
