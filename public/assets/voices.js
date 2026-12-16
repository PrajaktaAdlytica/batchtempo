
;(()=>{
 const toggles=[...document.querySelectorAll('.voices6 button')],quotes=document.querySelectorAll('#reviews article')
 toggles.forEach((b,i)=>{
  b.onclick=()=>{toggles.forEach((button,k)=>{button.setAttribute('aria-pressed',String(i===k));quotes[k].hidden=i!==k})}
  b.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();toggles[1-i].focus();toggles[1-i].click()}}
 })
 const chart=document.querySelector('.dots6')
 const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){chart.classList.add('draw6');observer.disconnect()}})
 observer.observe(chart)
})()
