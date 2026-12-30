const $=id=>document.getElementById(id)
const modes={
  signin:['Student sign-in','Sign in','New here? Choose Create account first.'],
  signup:['Create a student account','Create account','Use at least 6 characters. Confirm your email before signing in.'],
  reset:['Reset your password','Send reset link','Enter your account email. Open the newest reset link to choose a password.'],
  resend:['Confirm your email','Resend confirmation','Enter the email you used to register. Check spam before requesting another link.'],
  update:['Choose a new password','Save password','Enter a new password with at least 6 characters.']
}
const errors={
  invalid_credentials:'Email or password incorrect. Check the address, create an account if you’re new, or choose Forgot password.',
  email_not_confirmed:'Confirm your email first. Check spam or choose Resend confirmation.',
  over_email_send_rate_limit:'The academy has reached its email limit. Try again in an hour. Confirmed students can still sign in.',
  over_request_rate_limit:'Too many requests. Please wait a few minutes before trying again.',
  otp_expired:'This link has expired or was already used. Sign in or request a fresh link.',
  weak_password:'Choose a stronger password with at least 6 characters.',
  user_already_exists:'Try signing in or resetting your password.'
}
function notice(message,failed=false){
  $('authStatus').dataset.error=String(failed)
  $('authStatus').textContent=message
}
function problem(e){
  if(e.status===429)return errors[e.code]||errors.over_request_rate_limit
  if(errors[e.code])return errors[e.code]
  if(/fetch|network|load failed/i.test(e.message))return 'Connection failed. Check your network or open this page in Chrome or Safari and retry.'
  return e.message||'Sign-in failed. Please try again.'
}
export function authUnavailable(e){
  notice(problem(e),true)
  $('retry').hidden=false
}

export async function studentAccount(db,callback,ready,googleEnabled){
  const mail=$('email'), pass=$('password'), form=$('login')
  const redirect=location.origin+'/cbt/'
  let mode, signedIn=false, sending=false
  const google=$('google')
  let available=false
  function showGoogle(){
    google.hidden=!available || !['signin','signup'].includes(mode)
  }
  google.onclick=async()=>{
    if(sending||!available)return
    sending=true
    $('fields').disabled=true
    notice('Opening Google…')
    try{
      const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirect}})
      if(error)throw error
    }catch(e){notice(problem(e),true)}
    finally{sending=false;$('fields').disabled=false}
  }
  function choose(next){
    mode=next
    showGoogle()
    const [title,action,help]=modes[mode]
    $('accountTitle').textContent=title
    $('submitAuth').textContent=action
    $('mailBox').hidden=mail.disabled=mode==='update'
    $('passBox').hidden=pass.disabled=['reset','resend'].includes(mode)
    pass.value=''
    pass.type='password'
    $('reveal').textContent='Show'
    pass.autocomplete=mode==='signin'?'current-password':'new-password'
    pass.minLength=mode==='signin'?1:6
    for(const b of form.querySelectorAll('[data-mode]')){
      b.hidden=mode==='update'||b.dataset.mode===mode||(mode!=='signin'&&b.dataset.mode!=='signin')
      b.onclick=()=>choose(b.dataset.mode)
    }
    notice(help)
  }
  function display(session){
    signedIn=!!session
    $('identity').hidden=$('logout').hidden=!session
    $('identity').textContent=session?.user.email||''
    form.hidden=signedIn
    if(session){
      $('accountTitle').textContent='Signed in'
      notice('')
    }else choose('signin')
  }
  $('reveal').onclick=()=>{
    pass.type=pass.type==='password'?'text':'password'
    $('reveal').textContent=pass.type==='password'?'Show':'Hide'
  }
  $('logout').onclick=async()=>{
    const {error}=await db.auth.signOut({scope:'local'})
    if(error)notice(problem(error),true)
    else location.replace(location.pathname)
  }
  form.onsubmit=async e=>{
    e.preventDefault()
    if(sending)return
    sending=true
    $('fields').disabled=true
    notice('Please wait…')
    const email=mail.value.trim()
    const credentials={email,password:pass.value}
    try{
      let result
      switch(mode){
        case 'signin': result=await db.auth.signInWithPassword(credentials);break
        case 'signup': result=await db.auth.signUp({...credentials,options:{emailRedirectTo:redirect}});break
        case 'resend': result=await db.auth.resend({type:'signup',email,options:{emailRedirectTo:redirect}});break
        case 'reset': result=await db.auth.resetPasswordForEmail(email,{redirectTo:redirect});break
        case 'update': result=await db.auth.updateUser({password:pass.value});break
      }
      if(result.error)throw result.error
      if(result.data?.session||mode==='update'){
        const session=result.data?.session||(await db.auth.getSession()).data.session
        if(!session)throw Error('Session expired. Please sign in again.')
        pass.value=''
        display(session)
        ready(session)
      }else{
        const reset=mode==='reset'
        choose('signin')
        notice(reset?'If registered, check your inbox and spam folder for the reset link.':
          'Check your email and spam folder for confirmation. If already confirmed, sign in below.')
      }
    }catch(e){notice(problem(e),true)}
    finally{sending=false;$('fields').disabled=false}
  }
  const {data:{session},error}=await db.auth.getSession()
  if(error)throw error
  display(session)
  if(callback.has('error')||callback.has('access_token'))history.replaceState(null,'',location.pathname)
  if(callback.has('error')){
    notice(callback.get('error_code')==='otp_expired'?errors.otp_expired:
      'Sign-in did not finish. Try again or request a new confirmation email.',true)
  }else if(callback.has('access_token')){
    if(!session || session.access_token!==callback.get('access_token')){
      notice('This sign-in link could not be verified. Please sign in again.',true)
    }else if(callback.get('type')==='signup'){
      notice('Email confirmed. Welcome to Deep Maths Academy! You can start a test below.')
    }
  }
  if(!session)googleEnabled().then(enabled=>{available=enabled;showGoogle()}).catch(()=>{})
  if(callback.get('type')==='recovery'&&session&&session.access_token===callback.get('access_token')){
    form.hidden=false
    choose('update')
    return
  }
  // A confirmation link may open in another tab of the same browser.
  db.auth.onAuthStateChange((event,next)=>{
    if(event==='SIGNED_IN'&&next&&!signedIn&&!sending){
      display(next)
      ready(next)
    }
    if(event==='SIGNED_OUT'&&signedIn)location.replace(location.pathname)
  })
  ready(session)
}
