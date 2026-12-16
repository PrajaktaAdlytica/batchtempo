;(()=>{
 const doc=document,body=doc.body
 const chapters=all('main>.deep8'),sections=all('main>section')
 const lookup=new Map(chapters.map(n=>[n.id,n]))
 const title=doc.title
 let current=null
 for(const row of all('.tabs8')){
  const buttons=Array.from(row.children)
  const panes=row.closest('.spec8').querySelectorAll('.reading8')
  function show(i){
   buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));panes[j].hidden=i!==j})
  }
  buttons.forEach((b,i)=>{
   b.onclick=()=>show(i)
   b.onkeydown=e=>{
    let d=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0
    if(!d)return
    e.preventDefault();const j=(i+d+buttons.length)%buttons.length;show(j);buttons[j].focus()
   }
  })
 }
 function change(page,params){
  current=page
  body.classList.toggle('inside8',!!page)
  body.dataset.chapter=page?.id||''
  const share=page?.dataset.share.split(' ')||[]
  for(const s of sections){
   s.hidden=page?s!==page&&!share.includes(s.id):s.classList.contains('deep8')
  }
  doc.title=page?page.dataset.label+' · BatchTempo':title
  for(const link of all('header a,footer a')){
   if(page&&link.hash==='#'+page.id)link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
  }
  const skip=$('.skip')
  skip.href=page?'#'+page.id:'#problem';skip.textContent=page?'Skip to main content':'Skip to the case'
  if(page?.id==='contact'||page?.id==='pilot'){
   ask.value=page.id==='pilot'?'Pilot':params?.ask||'Question'
   offer.value=params?.product||'Full platform'
   sync();scope()
  }
  window.dispatchEvent(new Event('change8'))
 }
 function land(node,move=false){
  if(!node)return
  if(!node.hasAttribute('tabindex'))node.setAttribute('tabindex','-1')
  node.focus({preventScroll:true})
  const top=node.id==='home'?document.getElementById('distance13').offsetHeight:node===current?0:scrollY+node.getBoundingClientRect().top-(parseFloat(getComputedStyle(doc.documentElement).scrollPaddingTop)||78)
  window.scrollTo({top:Math.max(0,top),behavior:move&&!body.classList.contains('paused')?'smooth':'instant'})
 }
 function route(hash,params,byLink=false){
  const [name,part]=hash.slice(1).split('/')
  const page=lookup.get(name)||null
  const same=current===page
  if(!same||page&&!part)change(page,params)
  const target=page?(part&&page.dataset.share.split(' ').includes(part)?doc.getElementById(part):page):doc.getElementById(name||'home')
  land(target,byLink&&same)
 }
  let run10=0,animations10=[],pending10=null
 let release10=null
 function carry10(duration){
  const items=all('#home section .ink7,footer .factory3').map(n=>({n,r:n.getBoundingClientRect()}))
   .filter(({r})=>r.width>0&&r.top<innerHeight*.91&&r.bottom>innerHeight*.13)
   .sort((a,b)=>Math.abs(a.r.top+a.r.height/2-innerHeight/2)-Math.abs(b.r.top+b.r.height/2-innerHeight/2))
  const first=items[0]
  if(!first)return
  const {n,r}=first
  const ghost=doc.createElement('div')
  ghost.id='carry10';ghost.setAttribute('aria-hidden','true')
  if(n.closest('.milk9'))ghost.className='milk9'
  const clone=n.cloneNode(true)
  for(const child of clone.querySelectorAll('[id]'))child.removeAttribute('id')
  ghost.append(clone)
  Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px',transformOrigin:'50% '+(100*(n.dataset.meet||.69))+'%'})
  if(n.closest('.note9'))ghost.style.rotate='-3deg'
  doc.getElementById('home').append(ghost)
  n.style.visibility='hidden'
  const clip=100*(n.dataset.meet||.69)
  const a=ghost.animate([
   {opacity:.95,transform:'scale(1)',clipPath:'inset(0 0 0 0)'},
   {opacity:.87,transform:'scale(.98)',clipPath:'inset(4% 0 4% 0)',offset:.32},
   {opacity:0,transform:'scale(.76,.62)',clipPath:'inset('+clip+'% 0 '+(100-clip)+'% 0)'}
  ],{duration,fill:'forwards',easing:'cubic-bezier(.43,0,.55,1)'})
  release10=()=>{ghost.remove();n.style.visibility='';release10=null}
  a.onfinish=()=>{if(ghost.isConnected)release10?.()}
 }

 const reduce10=()=>body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches
 const emit10=(name,detail)=>window.dispatchEvent(new CustomEvent(name,{detail}))
 function stop10(){
  run10++
  release10?.()
  animations10.forEach(a=>a.cancel());animations10=[]
  if(pending10)clearTimeout(pending10)
  pending10=null
  body.classList.remove('crossing10')
  emit10('finish10')
 }
 function play10(n,frames,duration,delay=0){
  const a=n.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.69,.22,1)'})
  animations10.push(a)
  return a
 }
 function cross9(hash,params,byLink=true){
  const target=lookup.get(hash.slice(1).split('/')[0])||null
  const go=()=>route(hash,params,byLink)
  stop10()
  if(target===current||reduce10()||!doc.body.animate||doc.hidden)return go()
  const key=run10
  const narrow=innerWidth<720
  const out=narrow?145:195,duration=narrow?585:810
  const visible=()=>[...sections,doc.querySelector('footer'),doc.querySelector('.side')].filter(n=>{
   const r=n.getBoundingClientRect()
   return r.height&&r.top<innerHeight&&r.bottom>0
  })
  const pictures=()=>all('.ink7,.factory3,.drawing9,.canvas3,.proImage3,.desk,.stamp9,.photo9').filter(n=>{
   const r=n.getBoundingClientRect()
   return r.width&&r.top<innerHeight&&r.bottom>0&&!n.closest('.drawing9 .ink7,#carry10')
  })
  const exiting=visible()
  body.classList.add('crossing10')
  emit10('departure10')
  carry10(out+duration*.31)
  for(const n of pictures())play10(n,[{scale:1},{scale:'.96',opacity:.3}],out)
  for(const n of exiting){
   const a=play10(n,[{opacity:1},{opacity:0}],out)
   a.effect.updateTiming({fill:'forwards',easing:'ease-in'})
  }
  const enter=()=>{
   if(key!==run10)return
   pending10=null
   animations10.forEach(a=>a.cancel());animations10=[]
   go()
   if(reduce10()){stop10();return}
   emit10('arrival10',duration)
   for(const n of visible()){
    play10(n,[{opacity:0},{opacity:1}],duration*.69,duration*.02)
   }
   const opening=target?.querySelector('.opening8>div:first-child,.login10')
   if(opening&&opening.offsetWidth)play10(opening,[{translate:'0 '+(narrow?10:19)+'px'},{translate:'0 0'}],duration*.77,duration*.07)
   for(const n of pictures()){
    const side=n.getBoundingClientRect().left+n.offsetWidth/2>innerWidth/2?-1:1
    play10(n,[{opacity:0,scale:'.97',translate:side*(narrow?10:25)+'px 0'},{opacity:1,scale:'1',translate:'0 0'}],duration*.68,duration*.29)
   }
   pending10=setTimeout(()=>{if(key===run10)stop10()},duration+50)
  }
  pending10=setTimeout(enter,out)
 }
 window.addEventListener('pagehide',stop10)
 const form11=doc.getElementById('login10'), email11=doc.getElementById('email11'), password11=doc.getElementById('password11')
 const reveal11=doc.getElementById('reveal11'), status11=doc.getElementById('status11')
 function visible11(show){
  password11.type=show?'text':'password'
  reveal11.setAttribute('aria-label',show?'Hide password':'Show password')
 }
 reveal11.onclick=()=>visible11(password11.type==='password')
 function message11(field,text){
  doc.getElementById(field.getAttribute('aria-describedby')).textContent=text
  if(text)field.setAttribute('aria-invalid','true')
  else field.removeAttribute('aria-invalid')
 }
 for(const field of [email11,password11])field.oninput=()=>{message11(field,'');status11.textContent=''}
 form11.onsubmit=e=>{
  e.preventDefault()
  status11.textContent=''
  message11(email11,email11.validity.valid?'':'Enter a valid email address.')
  message11(password11,password11.value?'':'Enter your password.')
  const invalid=form11.querySelector('[aria-invalid=true]')
  if(invalid){invalid.focus();return}
  password11.value=''
  visible11(false)
  status11.textContent='Sign-in isn’t connected in this preview. No details were sent.'
 }
 function reset11(){
  form11.reset();visible11(false);message11(email11,'');message11(password11,'');status11.textContent=''
 }
 window.addEventListener('change8',()=>{if(current?.id!=='sign-in')reset11()})
 window.addEventListener('pagehide',reset11)
 for(const link of all('[data-topic]'))link.onclick=()=>{
  const t=doc.getElementById('topic9-'+link.dataset.topic)
  t.focus({preventScroll:true});t.scrollIntoView({behavior:body.classList.contains('paused')?'instant':'smooth',block:'start'})
 }

 doc.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]')
  if(!link||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return
  const name=link.hash.slice(1)
  if(!lookup.has(name)&&!current)return
  if(!doc.getElementById(name))return
  e.preventDefault()
  const local=current&&current.dataset.share.split(' ').includes(name)&&link.closest('main')
  const hash=local?'#'+current.id+'/'+name:link.hash
  const params=local?{ask:ask.value,product:offer.value}:{ask:link.dataset.ask,product:link.dataset.product}
  if(location.hash!==hash)history.pushState(params,'',hash)
  else history.replaceState(params,'',hash)
  cross9(hash,params)
 },true)
 window.addEventListener('hashchange',()=>{
  if(current||pending10||lookup.has(location.hash.slice(1).split('/')[0]))cross9(location.hash,history.state,false)
 })
 if(lookup.has(location.hash.slice(1).split('/')[0])){
  route(location.hash,history.state)
  window.addEventListener('load',()=>{if(current)route(location.hash,history.state)},{once:true})
 }
})()
