;(()=>{
const one=(x,n=document)=>n.querySelector(x),many=(x,n=document)=>Array.from(n.querySelectorAll(x))
const menus=many('.group3 button'),head=one('header'),bar=one('#menu')
function drop(which){
 for(let b of menus){b.setAttribute('aria-expanded',b===which);b.nextElementSibling.hidden=b!==which}
}
menus.forEach(b=>{b.onclick=()=>drop(b.nextElementSibling.hidden?b:null);b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();drop(b);one('a',b.nextElementSibling).focus()}}})
document.addEventListener('click',e=>{if(!e.target.closest('.group3 button'))drop()})
document.addEventListener('focusin',e=>{if(!e.target.closest('.group3')||!e.target.closest('.group3').contains(menus.find(b=>!b.nextElementSibling.hidden)||null))drop()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=menus.find(n=>!n.nextElementSibling.hidden);if(b){drop();b.focus();e.stopImmediatePropagation()}}},true)
const breakpoint=matchMedia('(max-width:1150px)')
breakpoint.addEventListener('change',()=>{drop();openMenu(false)})
const steps=many('.facet .switch3'),ids=many('.suite3 button span').map(n=>n.id)
function choose(t,i){
 const buttons=many('button',t)
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(t.closest('.faq3')){
  let first=true
  for(let d of many('details',t.parentElement)){d.hidden=i!==0&&i!==+d.dataset.kind;d.open=first&&!d.hidden;if(!d.hidden)first=false}
 }else many('.part3',t.parentElement).forEach((part,j)=>part.hidden=i!==j)
}
steps.forEach(t=>{const buttons=many('button',t);buttons.forEach((b,i)=>{
 b.onclick=()=>choose(t,i)
 b.onkeydown=e=>{let d=['ArrowLeft','ArrowUp'].includes(e.key)?-1:['ArrowDown','ArrowRight'].includes(e.key)?1:0;if(!d)return;e.preventDefault();let n=(i+d+buttons.length)%buttons.length;buttons[n].focus();choose(t,n)}
})})
function toProduct(hash){const pos=ids.indexOf(hash.slice(1));if(pos<0)return;const row=one('.suite3 .switch3');choose(row,pos);row.scrollIntoView({block:'start'});many('button',row)[pos].focus({preventScroll:true})}
many('a[href^="#"]').forEach(el=>{if(ids.includes(el.hash.slice(1)))el.addEventListener('click',e=>{e.preventDefault();if(location.hash!==el.hash)history.pushState(null,'',el.hash);toProduct(el.hash)})})
window.addEventListener('hashchange',()=>toProduct(location.hash))
if(ids.includes(location.hash.slice(1)))window.addEventListener('load',()=>toProduct(location.hash))
const onscreen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('onscreen3',e.isIntersecting)),{rootMargin:'0px 0px -5% 0px'})
many('.facet,footer').forEach(e=>onscreen.observe(e))
const map=new Map(many('#menu a').map(a=>[a.hash.slice(1),a.closest('.group3')||a]))
const area=many('main>section');let prev
function syncNav(){
 head.classList.toggle('compact3',window.scrollY>60)
 let here=area.filter(n=>n.offsetHeight&&n.getBoundingClientRect().top<innerHeight*.36).at(-1)
 if(prev===here)return;prev=here
 for(let n of map.values())n.classList.remove('active3')
 map.get(here?.id)?.classList.add('active3')
}
window.addEventListener('change8',syncNav);window.addEventListener('scroll',syncNav,{passive:true});syncNav()
})()
