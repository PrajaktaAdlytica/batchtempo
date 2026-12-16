const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const menu=$('#menu'),burger=$('#burger');
function openMenu(b){burger.setAttribute('aria-expanded',String(b));burger.textContent=b?'Close':'Menu';menu.classList.toggle('show',b)}
burger.onclick=()=>{let show=!menu.classList.contains('show');openMenu(show);if(show)menu.querySelector('button').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('show')){openMenu(false);burger.focus()}});
document.addEventListener('click',e=>{if(!burger.contains(e.target)&&!e.target.closest(".group3 button"))openMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))openMenu(false)});
function jump(){if(location.hash){const n=document.getElementById(location.hash.slice(1));if(n?.tagName==='DETAILS'){n.open=true;n.scrollIntoView({block:'center'})}}}
window.addEventListener('hashchange',jump);jump();
const cases=[{id:'BT-024',date:'04 Dec 2026',finding:'Printer appears 24 minutes ahead',rows:[['S-17','10:18','10:42'],['S-38','11:03','11:27']],proof:'Both pairs refer to the same two scans. Select a scan ID to check its sources. The logger is the reference clock. Neither reading establishes the absolute time.',gap:'Batch start unresolved · No start entry on the shift sheet.',notes:'Two event pairs found. Relative offset proposed.',history:[]},{id:'BT-025',date:'05 Dec 2026',finding:'No shared event found',rows:[['Missing','09:07','09:31']],proof:'The printer entry could be a reprint. The gap is 24 minutes, but there is no shared ID to establish that these entries refer to the same event.',gap:'Offset unresolved · Request the original scan file.',notes:'No matched IDs. Estimate withheld.',history:[]}];
let ix=0,sel=0;
function sources(i,c=cases[ix]){
 const r=c.rows[i];
 return [['Printer P7 · '+(ix?'v1':'v2'),r[2]+' · '+(ix?'No scan ID':'row '+[18,32][i]+' · '+r[0])],['Logger L2 · v1',r[1]+' · '+(ix?'No scan ID':'row '+[41,57][i]+' · '+r[0])],['Shift sheet · '+(ix?'v1':'v3'),ix?'Page 1 · “Label reprinted”':'Page 2 · Start field blank']]}
function paintSource(){all('#events tr').forEach((tr,i)=>{tr.classList.toggle('chosen',sel===i);tr.querySelector('button')?.setAttribute('aria-pressed',String(i===sel))});$('#sources').innerHTML=sources(sel).map(([a,b])=>'<p><b>'+a+'</b>'+b+'</p>').join('')}
function log(){
 let c=cases[ix],last=c.history.at(-1);$('#outcome').textContent=last||'No reviewer decision yet. Download is available after review.';
 $('#history').innerHTML='<li>'+c.notes+'</li>'+c.history.map(t=>'<li>'+t+'</li>').join('');$('#download').disabled=!last;$('#reset').disabled=!last;
 $('#accept').disabled=!!ix||!!last?.includes('Offset reviewed');$('#hold').disabled=!!last?.includes('Left unresolved')
}
function render(){
 const c=cases[ix];sel=0;all('[data-case]').forEach((n,i)=>n.setAttribute('aria-pressed',String(i===ix)));$('#date').textContent=c.id+' · '+c.date+' · UTC−05:00';$('#finding').textContent=c.finding;$('#events').innerHTML=c.rows.map(([id,l,p],i)=>'<tr><td>'+(ix?id:'<button data-scan="'+i+'">'+id+'</button>')+'</td><td>'+l+'</td><td>'+p+'</td><td>24 min</td></tr>').join('');$('#evidence').textContent=c.proof;$('#gap').textContent='○ '+c.gap;
 all('[data-scan]').forEach(n=>n.onclick=()=>{sel=Number(n.dataset.scan);paintSource()});paintSource();log()
}
all('[data-case]').forEach(el=>el.onclick=()=>{ix=Number(el.dataset.case);render()});
function decide(msg){const c=cases[ix];c.history.push(c.date+' · 12:'+String(2+c.history.length).padStart(2,'0')+' · Mira Shah · '+msg);log()}
$('#accept').onclick=()=>{if(!ix)decide('Offset reviewed. The start is still unresolved.')};
$('#hold').onclick=()=>decide(ix?'Left unresolved. Records lead to locate the scan file.':'Left unresolved. Request an independent clock check.');
$('#reset').onclick=()=>{cases[ix].history=[];render()};
$('#download').onclick=()=>{
 const c=cases[ix];if(!c.history.length)return;
 const data='<!doctype html><html lang="en"><meta charset="utf-8"><title>'+c.id+' · DEMO · SIMULATED DATA</title><style>body{font:16px/1.45 system-ui;max-width:760px;margin:5% auto;padding:12px;color:#281529}h2{font-size:21px}header{font-weight:bold;color:#58335F}@media print{body{font-size:12px;margin:0}header{position:fixed;top:0}}</style><link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBmaWxsPSJjdXJyZW50Q29sb3IiIGNvbG9yPSIjRkZGMERCIiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkJhdGNoVGVtcG8iPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iMjEiIGZpbGw9IiMzMDFBMzIiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3IDcpIHNjYWxlKC44NikiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQgNjdDNSA0NyAxOSAyOSA0NCAyNUw0MCAxM0g2MEw1NiAyNUM4MSAyOSA5NSA0NyA5NiA2N0g4M0M4MSA0OSA2OSAzNiA1MCAzNlMxOSA0OSAxNyA2N1pNMSA3NEg5OUw5MCA4NkgxMFpNMjQgNDhMNDkgNTVMNzQgNDFMNTUgNjhINDRaIi8+PC9nPjwvc3ZnPg=="><header><img style="vertical-align:middle" alt="BatchTempo" width="182" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjUwIDIwNyIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iIzMwMUEzMiIgY2xhc3M9ImtpdGNoZW4xMyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJCYXRjaFRlbXBvIj48ZyB0cmFuc2Zvcm09InNjYWxlKDIuMDcpIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik03IDY2UTkgMzIgNDYgMjZWMjJRMzkgMjEgMzkgMTdDMzkgOSA2MSA5IDYxIDE3UTYxIDIxIDU0IDIyVjI2UTkxIDMyIDkzIDY2SDg1QzgyIDQ2IDY4IDMyIDUwIDMyUzE4IDQ2IDE1IDY2WiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTIgNzJIOThROTQgNzkgODYgNzlIMTRRNiA3OSAyIDcyWk0yMCA4M0g4MEw3NSA4N0gyNVoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00OCAzNkg1MlY0M0g0OFpNMjEgNjFIMjZWNjVIMjFaTTc0IDYxSDc5VjY1SDc0WiIvPjxnIGNsYXNzPSJtaW51dGUiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQ3IDYxTDY5IDQ1TDUzIDY2WiIvPjwvZz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMCA1MEw1MiA2MEw0OCA2NloiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjYyLjYiIHI9IjQuMjUiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjM3IDU3LjUpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xIDBIMzZDNTcgMCA3MCA3IDcwIDIzQzcwIDM1IDYyIDQzIDQ2IDQ3QzY2IDQ5IDc1IDU4IDc1IDcyQzc1IDkwIDYxIDEwMCAzNyAxMDBIMVY5N0MxMiA5NyAxMyA5NSAxMyA4NFYxNkMxMyA1IDEyIDMgMSAzWk0yNyA0NUgzNEM1MCA0NSA1NSAzOCA1NSAyNEM1NSAxMCA0NyA0IDM0IDRIMjdaTTI3IDQ5Vjg3UTI3IDk2IDM1IDk2QzUxIDk2IDYwIDg5IDYwIDczUTYwIDQ5IDM0IDQ5WiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4OCAwKSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMDBWOTdDOCA5NiAxMSA5MSAxNiA3OUw0OCAtMkg1MUw4NiA4NlE5MCA5NyA5NyA5N1YxMDBINjFWOTdRNzUgOTcgNzAgODZMNjIgNjZIMjdMMjAgODVRMTUgOTcgMzAgOTdWMTAwWk0yOSA2MUg2MEw0NCAyMVoiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg3IDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBIODRMODUgMjRIODJDNzkgNyA3NSA1IDYyIDVINDlWODVRNDkgOTcgNjMgOTdWMTAwSDIxVjk3UTM1IDk3IDM1IDg1VjVIMjJRNiA1IDIgMjRILTFaIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI4MiAwKSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNODUgMEw4NyAzMkg4NEM3OSAxNCA2OCAyIDUxIDJDMzEgMiAxOSAyMCAxOSA1MFMzMyA5OCA1NCA5OFE3NCA5OCA4OCA3Nkw5MSA3OFE3OCAxMDIgNDkgMTAyQzIwIDEwMiAzIDgwIDMgNTFDMyAyMSAyMyAtMiA1MSAtMkM2NiAtMiA3NCA1IDc4IDVRODEgNSA4MiAwWiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzODYgMCkiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEg0MFYzUTI3IDMgMjcgMTVWNDZINzJWMTVRNzIgMyA1OSAzVjBIOTlWM1E4NiAzIDg2IDE1Vjg1UTg2IDk3IDk5IDk3VjEwMEg1OVY5N1E3MiA5NyA3MiA4NVY1MUgyN1Y4NVEyNyA5NyA0MCA5N1YxMDBIMFY5N1ExMyA5NyAxMyA4NVYxNVExMyAzIDAgM1oiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTAyIDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBIODRMODUgMjRIODJDNzkgNyA3NSA1IDYyIDVINDlWODVRNDkgOTcgNjMgOTdWMTAwSDIxVjk3UTM1IDk3IDM1IDg1VjVIMjJRNiA1IDIgMjRILTFaIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYwMCAwKSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDc1TDc2IDIySDczQzcwIDYgNjcgNSA1MiA1SDI3VjQ1SDQ3QzU3IDQ1IDU5IDQyIDYwIDMxSDYzVjY0SDYwQzU5IDUzIDU3IDUwIDQ3IDUwSDI3Vjg2UTI3IDk1IDM3IDk1SDUyQzY3IDk1IDcyIDkxIDc5IDc0SDgyTDc1IDEwMEgwVjk3UTEzIDk3IDEzIDg1VjE1UTEzIDMgMCAzWiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2OTQgMCkiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyOUw2MCA3NUw5MCAwSDExN1YzUTEwNCAzIDEwNCAxNVY4NVExMDQgOTcgMTE3IDk3VjEwMEg3N1Y5N1E5MCA5NyA5MCA4NVYxMkw1NCAxMDFINTJMMTcgMTVWODFRMTcgOTcgMzEgOTdWMTAwSDBWOTdRMTIgOTcgMTIgODFWMTVRMTIgMyAwIDNaIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyNCAwKSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDM3UTc0IDAgNzQgMjdDNzQgNDYgNTggNTcgMzQgNTdIMjdWODVRMjcgOTcgNDEgOTdWMTAwSDBWOTdRMTMgOTcgMTMgODVWMTVRMTMgMyAwIDNaTTI3IDVWNTJIMzRDNTAgNTIgNTkgNDQgNTkgMjhTNTEgNCAzNCA0WiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MTEgMCkiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTUwIC0yQzc4IC0yIDk4IDIwIDk4IDUwUzc4IDEwMiA1MCAxMDJTMyA4MCAzIDUwUzIyIC0yIDUwIC0yWk01MCAyQzMwIDIgMTkgMjAgMTkgNTBTMzAgOTggNTAgOThTODIgODAgODIgNTBTNzAgMiA1MCAyWiIvPjwvZz48L2c+PC9zdmc+"> &nbsp; / &nbsp; DEMO · SIMULATED DATA</header><h1>'+c.id+' · Timeline Recovery</h1><p>'+c.date+' · UTC−05:00 · Reviewer Mira Shah</p><h2>'+c.finding+'</h2><p>'+c.proof.replace('Select a scan ID to check its sources. ','')+'</p>'+c.rows.map((r,i)=>'<p>'+sources(i).map(v=>v.join(' — ')).join('<br>')+(ix?'':'<br>Estimated printer time on logger clock · '+r[1])+'</p>').join('')+'<b>'+c.gap+'</b><h2>Decision history</h2><ol>'+$('#history').innerHTML+'</ol><p>Export generated · '+new Date().toISOString()+'</p><small>Fictional review only. The reviewer owns disposition.</small></html>';
 const url=URL.createObjectURL(new Blob([data],{type:'text/html;charset=UTF-8'}));const a=document.createElement('a');a.href=url;a.download='BatchTempo-'+c.id+'-DEMO.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
 $('#outcome').textContent=c.history.at(-1)+' Printable record generated.'
};render();
let form=$('#inquiry'),ask=$('#ask'),offer=$('#offer'),types=$('#types'),boxes=all('#types input');
function sync(){types.hidden=ask.value!=='Pilot';$('#msg').hidden=ask.value!=='Question';$('#msg textarea').required=!$('#msg').hidden;boxes[0].setCustomValidity(!types.hidden&&!boxes.some(b=>b.checked)?'Select a record type or choose Unsure.':'');$('#reply').textContent=''}
all('[data-ask]').forEach(el=>el.addEventListener('click',()=>{ask.value=el.dataset.ask;offer.value=el.dataset.product||(ask.value==='Pilot'?'Timeline Recovery':'Full platform');sync()}));
form.addEventListener('input',sync);form.addEventListener('change',sync);sync();
form.onsubmit=e=>{e.preventDefault();$('#reply').textContent='Preview only · '+ask.selectedOptions[0].text+' · '+offer.value+'. '+({Pilot:'Next, agree on authorized cases, a baseline and a reviewer.',Question:'Your question would go to the team.',Pricing:'Next, confirm the products, sites and shifts in scope.','Guided demo':'Next, arrange a walkthrough using the fictional cases.'}[ask.value])+' Nothing was sent.'};
all('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=document.getElementById(a.hash.slice(1));if(target?.tagName==='DETAILS')target.open=true}));
function scope(){const pilot=ask.value==='Pilot';if(pilot)offer.value='Timeline Recovery';offer.disabled=pilot}
ask.addEventListener('change',scope);all('[data-ask]').forEach(el=>el.addEventListener('click',scope));scope();

(()=>{
let tab=0,aligned=false
const specs=[
 ['Recorded times','Each line joins two records with the same scan ID. The vertical axis uses local clock time. The overlay subtracts 24 minutes from the printer records and keeps the originals visible.','Both shared scans put the printer 24 minutes ahead of the logger.'],
 ['Source coverage','We looked for a source for three events in BT-024. Each matched scan needs both records. A blank start field leaves the start open.','The shift sheet has no start entry. The offset cannot supply one.'],
 ['Case comparison','Each marker represents one fictional case. Horizontal position shows how many shared scan IDs support a comparison. A similar gap by itself cannot establish an offset.','BT-025 has a similar gap but no matching scan ID. Its offset stays unresolved.']
]
const area=$('#plotarea'),tabs=all('.tabs button'),action=$('#compareClock')
let drawing
function draw(){
 const narrow=area.clientWidth<650, w=narrow?340:960,H=narrow?335:334
 const violet='#7b4789',peach='#da623d',ink='#311a34',pale='#ebdbef'
 let chart='',labels='',caption='',summary=''
 const t=(x,y,v,size=15,fill=ink,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" text-anchor="'+a+'" font-size="'+size+'">'+v+'</text>'
 const l=(x,y,X,Y,c='#ddcfde',width=1,cl='',dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+width+'" class="'+cl+'" stroke-dasharray="'+dash+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 if(tab===0){
   const A=narrow?97:236,B=w-(narrow?84:203),Y=m=>255-2.3*m
   for(let i=0;i<=90;i+=15){let y=Y(i);chart+=l(49,y,w-3,y)+t(1,y+4,(10+Math.floor(i/60))+':'+String(i%60).padStart(2,'0'),narrow?12:14)}
   ;[A,B].forEach((x,i)=>{chart+=l(x,36,x,260,'#c4b1c2',1,'','4 4')+t(x,287,i?'S-38':'S-17',15,ink,'middle')})
   ;[[42,87,peach,'10:42','11:27'],[18,63,violet,'10:18','11:03']].forEach(([a,b,c,q,r],i)=>{
    chart+=l(A,Y(a),B,Y(b),c,4,'draw')+dot(A,Y(a),6,c)+dot(B,Y(b),6,c)
    labels+= t(A,Y(a)-13,q,16,ink,'middle')+t(B,Y(b)-13,r,16,ink,'middle')
    if(i===0&&aligned)chart+='<g class="overlay">'+l(A,Y(a),B,Y(b),'#fffaf6',2,'','6 4')+dot(A,Y(a),4,peach)+dot(B,Y(b),4,peach)+'</g>'
   })
   chart+=dot(60,12,5,peach)+t(73,17,'Printer P7',14)+dot(177,12,5,violet)+t(190,17,'Logger L2',14)
   if(aligned)labels+=t(w/2,319,'Dashed overlay = printer − 24 min',14,ink,'middle')
   summary='S-17, printer 10:42 and logger 10:18. S-38, printer 11:27 and logger 11:03.'+(aligned?' Adjusted estimates 10:18 and 11:03.':'')
 }else if(tab===1){
   const x=narrow?83:164,y=narrow?95:148,r=narrow?58:96
   chart+='<g fill="none" stroke-width="'+(narrow?24:42)+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+pale+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" transform="rotate(-90 '+x+' '+y+')" stroke="'+violet+'" stroke-dasharray="'+(Math.PI*r*4/3)+' 900" class="donut"/></g>'
   chart+=t(x,y+8,'2 / 3',narrow?26:41,ink,'middle')+t(narrow?168:305,y-3,'events with',narrow?18:22)+t(narrow?168:305,y+22,'source records',narrow?18:22)
   ;['Printer P7','Logger L2','Start field'].forEach((v,i)=>{
    let X=narrow?96:620,Y=(narrow?199:54)+i*(narrow?43:77),W=w-X-50,h=narrow?28:48
    chart+=t(X-13,Y+h/2+5,v,narrow?14:17,ink,'end')+'<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+h+'" fill="'+pale+'"/>'+(i===2?'':'<rect class="barsIn" x="'+X+'" y="'+Y+'" width="'+W+'" height="'+h+'" fill="'+(i?violet:'#ee9878')+'"/>')+t(w-35,Y+h/2+5,i===2?'0/1':'2/2',16)
   })
   summary='2 of 3 events sourced. Printer and logger each contain both scans. No start time on the shift sheet.'
 }else{
   ;[0,1,2].forEach(i=>{let x=w*(.21+.29*i);chart+=l(x,40,x,247)+t(x,268,String(i),15,ink,'middle')})
   ;[0,1].forEach(i=>{let x=w*(.79-.58*i),y=85+i*106,history=cases[i].history,decision=!history.length?'Awaiting review':history.at(-1).includes('Left unresolved')?'Left unresolved':'Offset reviewed';chart+=t(x+(i?48:-48),y+29,decision,narrow?13:16,violet,i?'start':'end')+l(0,y,w,y)+dot(x,y,34,i?'#f6b193':pale)+t(x,y+5,i?'BT-025':'BT-024',14,ink,'middle')+t(x+(i?48:-48),y+5,i?'Missing IDs':'Two matches',narrow?16:22,ink,i?'start':'end')})
   chart+=t(w/2,301,'Shared scan IDs per case',15,ink,'middle')
   summary='BT-024 has 2 matching IDs. BT-025 has zero. '+cases.map(c=>c.id+' '+(c.history.at(-1)||'awaiting review')).join('. ')
 }
 const head=aligned&&tab===0?'Estimated alignment':specs[tab][0]
 $('#method').textContent=specs[tab][1];$('.fhead h3').textContent=head
 $('#takeaway').textContent=tab===2&&cases.some(c=>c.history.length)?cases.filter(c=>c.history.length).length+' of 2 cases have a reviewer decision. Any missing evidence stays open.':aligned&&tab===0?'Subtracting 24 minutes gives 10:18 and 11:03 on the logger clock. The start remains unresolved.':specs[tab][2]
 action.textContent=tab===0?(aligned?'Show recorded times':'Align the clocks'):tab===1?'Inspect BT-024 ↗':'Inspect BT-025 ↗'
 if(tab)action.removeAttribute('aria-pressed');else action.setAttribute('aria-pressed',aligned)
 const plot=chart+labels
 area.innerHTML='<svg viewBox="0 0 '+w+' '+H+'" role="img" aria-label="'+summary+'">'+plot+'</svg>'
 const outH=H+112
 drawing='<svg xmlns="http://www.w3.org/2000/svg" width="'+(w+64)+'" height="'+outH+'" font-family="Arial,sans-serif"><rect width="100%" height="100%" fill="#fffaf6"/><g fill="#301A32" transform="translate(32 8)scale(.29)"><path fill-rule="evenodd" d="M7 66Q9 32 46 26V22Q39 21 39 17C39 9 61 9 61 17Q61 21 54 22V26Q91 32 93 66H85C82 46 68 32 50 32S18 46 15 66Z"/><path fill-rule="evenodd" d="M2 72H98Q94 79 86 79H14Q6 79 2 72ZM20 83H80L75 87H25Z"/><path fill-rule="evenodd" d="M48 36H52V43H48ZM21 61H26V65H21ZM74 61H79V65H74Z"/><g class="minute"><path fill-rule="evenodd" d="M47 61L69 45L53 66Z"/></g><path fill-rule="evenodd" d="M30 50L52 60L48 66Z"/><circle cx="50" cy="62.6" r="4.25"/></g>'+t(69,28,'BatchTempo  /  DEMO · SIMULATED DATA',13)+t(32,68,head+(tab===2?'':' · BT-024'),21)+'<g transform="translate(32 85)">'+(aligned&&!tab?plot.replace('class="overlay"','transform="translate(0 55.2)"'):plot)+'</g></svg>'
}
tabs.forEach((b,i)=>b.onclick=()=>{tab=i;tabs.forEach((n,j)=>n.setAttribute('aria-pressed',i===j));draw()})
action.onclick=()=>{if(!tab){aligned=!aligned;draw()}else{all('[data-case]')[tab-1].click();location.hash='demo';all('[data-case]')[tab-1].focus({preventScroll:true})}}
$('#explain').onclick=()=>{let m=$('#method');m.hidden=!m.hidden;$('#explain').setAttribute('aria-expanded',!m.hidden)}
$('#savePlot').onclick=()=>{let a=document.createElement('a');a.download='BatchTempo-'+['clocks','sources','queue'][tab]+'-DEMO.svg';a.href=URL.createObjectURL(new Blob([drawing],{type:'image/svg+xml'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
new MutationObserver(()=>{if(tab===2)draw()}).observe($('#history'),{childList:true})
let w=0
new ResizeObserver(()=>{if(w!==area.clientWidth){w=area.clientWidth;draw()}}).observe(area)
draw()
})();
;(()=>{
const frame=$('#scene'),story=$('#journey'),stage=$('.screen'),pages=all('.page'),stops=all('.stops [data-go]'),clamp=x=>Math.max(0,Math.min(1,x)),smooth=(a,b,x)=>{let z=clamp((x-a)/(b-a));return z*z*(3-2*z)}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let world,playing=false,pause=motion.matches,was=0,clock=0,x=0,y=0,X=0,Y=0,raf=0,anim=null,prev=-1,autoTimer
let start,length
const shots=all('main>section:not(#journey):not(.deep8),footer').map(el=>({el,id:el.id}))
const sky4=$('#sky'),webFrame=$('#world'),window6=$('#platform .layers3')
let lastRide=false,frames4=[];let slowFrames5=0,light5=false,full5=0,restore5=0
function density5(ms,dt){
 // Lower the drawing-buffer cost only after several slow moving frames.
 if(!world||pause)return
 if(ms-lastMS>175)slowFrames5=0
 else slowFrames5=Math.max(0,slowFrames5+(dt>36?1:-1))
 if(slowFrames5>=4&&!light5){light5=true;world.rate(true)}
 if(light5){
 clearTimeout(restore5)
 restore5=setTimeout(()=>{light5=false;slowFrames5=0;full5=1;run()},195)
 }
}

let cameraY=0,lastMS=0,settling=false,focus6=0
const mix4=(a,b,t)=>a+(b-a)*t
const weights6=[1,0,0],buttons6=all('#platform .read6 button')
const label6=['Label printer P7 · v2','Equipment logger L2 · v1','Shift sheet · v3']
const record6=['S-17 printed at 10:42','S-17 logged at 10:18','Batch start unconfirmed']
function select6(n){
 focus6=n
 buttons6.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 $('#readout6').textContent=label6[n]+'  ·  '+record6[n]
 run()
}
buttons6.forEach((button,i)=>{
 button.onclick=()=>select6(i)
 button.onkeydown=e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault()
 let n=(i+(e.key==='ArrowRight'?1:2))%3;buttons6[n].focus();select6(n)}
})
function survey(){
 frames4=shots.map(({el,id})=>{
  const rect=el.getBoundingClientRect()
  return {id,at:scrollY+rect.top+Math.min(rect.height,innerHeight)*.5-innerHeight*.5-27}
 })
}
function resetRide(){
 if(!lastRide)return
 lastRide=false;sky4.style.removeProperty('--bloom');sky4.style.removeProperty('--lit')
}
function ride(beyond,time,mx,my,ms){
 const w=innerWidth,h=innerHeight,rect=window6.getBoundingClientRect()
 const dt=Math.min(50,Math.max(ms-lastMS,10))
 const y=(rect.top+rect.height/2)/h,x=(rect.left+rect.width/2)/w
 const intro=clamp(beyond/(h*.58)),away=Math.abs(y-.5)
 const visibility=intro<1?1:1-smooth(.27,.62,away)
 webFrame.style.opacity=String(visibility)
 lastRide=true;settling=false
 if(visibility<.001){
  sky4.style.setProperty('--bloom','0')
  lastMS=ms;return
 }
 density5(ms,dt);lastMS=ms
 for(let j=0;j<3;j++){
  const goal=j===focus6?1:0
  const next=mix4(weights6[j],goal,1-Math.exp(-dt/135))
  weights6[j]=Math.abs(next-goal)<.002?goal:next
  if(weights6[j]!==goal)settling=true
 }
 const diam=Math.min(rect.width*.944,rect.height*1.09,.65*h)
 sky4.style.setProperty('--lit',x*100+'% '+y*100+'%')
 sky4.style.setProperty('--bloom',String(.53*visibility*intro))
 world.travel({w,h,x,y,diam,scroll:.5-y,weights:weights6,intro,time})
}
function tour5(from,to,t){
 if(!frames4.length)return t
 const mark=mix4(from,to,t)
 let l=from,r=to
 for(const f of frames4){if(f.at<=from||f.at>=to)continue;if(f.at>mark){r=f.at;break}l=f.at}
 const fraction=(mark-l)/Math.max(1,r-l)
 return (mark-from-.54*(r-l)*Math.sin(Math.PI*2*fraction)/(Math.PI*2))/(to-from)
}

function measure(){if(story.hidden){run();return}start=story.offsetTop-parseFloat(getComputedStyle(stage).top);const lead=document.getElementById('distance13').offsetHeight;start+=lead;length=story.offsetHeight-stage.offsetHeight-lead;world?.resize();survey();run()}
const stopTour=$('#endTour');function cancel(){stopTour.hidden=true;anim=null;playing=false;$('#play').textContent='▶';$('#play').setAttribute('aria-label','Play story');$('#play').title='Play story'}
function go(n,auto=false){
 cancel()
 const dest=Math.max(0,start+length*[0,.32,.61,.90][n])
 if(pause){window.scrollTo(0,dest);return}
 anim={from:scrollY,to:dest,stamp:performance.now(),duration:auto?17300:970+Math.abs(scrollY-dest)*.15}
 if(auto){playing=true;$('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause story');$('#play').title='Pause story'}
 run()
}
all('[data-go]').forEach(el=>el.onclick=()=>{const i=+el.dataset.go;if(el.closest('.page'))stops[i].focus({preventScroll:true});go(i)})
let return4
function toggle(){
 cancel()
 const depth=!document.body.classList.contains('inside8')&&scrollY>start+length
 const active=depth&&shots.find(({el})=>{
   const rect=el.getBoundingClientRect()
   return rect.top<=innerHeight*.5&&rect.bottom>innerHeight*.5
 })
 let anchor=null,old
 if(active){
  const targets=[...active.el.querySelectorAll('h2,h3,details,form,.desk,.folio,footer nav,.links,.word3,.choice3,.roles3,.quotes,.offers3,.faq3')].filter(el=>el.offsetHeight)
  const distance=el=>Math.abs(el.getBoundingClientRect().top-innerHeight*.45)
  anchor=targets.sort((a,b)=>distance(a)-distance(b))[0]||active.el
  old=anchor.getBoundingClientRect().top
 }
 const saved=return4,here=scrollY
 document.body.classList.toggle('paused',pause)
 let b=$('#pause')
 b.textContent=pause?'▶':'Ⅱ'
 b.title=pause?'Enable motion':'Pause motion'
 b.setAttribute('aria-label',b.title)
 $('#play').hidden=pause
 measure()
 if(!pause&&saved&&Math.abs(saved.leftAt-here)<3&&saved.w===innerWidth){
   window.scrollTo({top:saved.was,behavior:'instant'})
 }else if(anchor){
   const target=anchor.getBoundingClientRect().top+scrollY-Math.max(-90,Math.min(innerHeight*.46,old))
   window.scrollTo({top:target,behavior:'instant'})
 }
 return4=pause&&depth?{leftAt:scrollY,was:here,w:innerWidth}:null
 track()
}
$('#pause').onclick=()=>{pause=!pause;toggle()}
$('#play').onclick=()=>{if(playing)cancel();else{if((scrollY-start)/length>.88)window.scrollTo(0,start);go(3,true)}}
motion.onchange=e=>{pause=e.matches;toggle()}
stopTour.onclick=cancel
document.addEventListener('pointerdown',ev=>{if(playing&&!ev.target.closest('#play,#endTour'))cancel()},{passive:true})
for(let e of ['wheel','touchstart','keydown'])window.addEventListener(e,event=>{if(event.target?.closest?.('#play,#endTour')&&e!=='wheel'&&(e!=='keydown'||['Enter',' '].includes(event.key)))return;cancel()},{passive:true})
document.addEventListener('click',e=>{if(e.defaultPrevented||!e.target.closest('a'))return
 cancel()
 const link=e.target.closest('header a,footer a,.side a')
 if(!link||!link.hash||pause||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
 const goal=document.getElementById(link.hash.slice(1))
 if(!goal||goal.closest('.suite3'))return
 e.preventDefault()
 if(location.hash!==link.hash)history.pushState(null,'',link.hash)
 if(!goal.hasAttribute('tabindex'))goal.setAttribute('tabindex','-1')
 goal.focus({preventScroll:true})
 const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0
 const dest=link.hash==='#home'?document.getElementById('distance13').offsetHeight:Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,scrollY+goal.getBoundingClientRect().top-pad))
 if(Math.abs(dest-scrollY)>3*innerHeight){
  const origin=dest-Math.sign(dest-scrollY)*Math.min(185,innerHeight*.21)
  window.scrollTo({top:origin,behavior:'instant'})
  cameraY=origin
 }
 anim={from:scrollY,to:dest,stamp:performance.now(),duration:Math.min(1000,475+Math.abs(dest-scrollY)*.084)}
 run()})
const anchors=all('.side a')
function update(q,exit){
 let idx=Math.round(q)
 stage.style.setProperty('--plate',(1-smooth(.09,.85,q))*.91 + .09*(1-smooth(.64,1.32,q)))
 stage.style.setProperty('--shift',smooth(.04,.89,q))
 stage.style.setProperty('--in',smooth(.21,.66,q))
 stage.style.setProperty('--op',smooth(2.74,2.98,q)*(1-smooth(.01,.25,exit)))
 stage.style.setProperty('--gone',smooth(.001,.14,exit))
 $('#sky').style.setProperty('--sky',.17+.83*smooth(.15,.82,q))
 stage.style.setProperty('--travel',clamp((scrollY-start)/length))
 pages.forEach((p,i)=>{
 const d=i-q,a=i===idx?1:0
 p.style.setProperty('--a',a)
 p.style.setProperty('--dy',(Math.max(-1,Math.min(d,1))*(innerWidth<=760?13:24))+'px')
 if(idx!==prev){p.inert=i!==idx;stops[i].setAttribute('aria-current',i===idx)}
 })
 prev=idx
 if(!world&&frame.dataset.still!==String(idx)){frame.dataset.still=idx}
}
function draw(ms){
 raf=0;if(document.hidden)return;if(full5){world?.rate(false);full5=0}
 const dt=Math.min(70,ms-was);was=ms
 if(anim){
 let u=clamp((ms-anim.stamp)/anim.duration)
 let f=u*u*(3-2*u)
 if(playing&&!anim.tour){let t=u*3,base=Math.min(2,Math.floor(t));f=(base+smooth(.24,.91,t-base))/3}
 if(anim.tour){anim.to=document.documentElement.scrollHeight-innerHeight;f=tour5(anim.from,anim.to,u)}
 window.scrollTo(0,anim.from+(anim.to-anim.from)*f)
 if(u>=1){
  if(playing&&!anim.tour&&world&&!pause){
   stopTour.hidden=false
   anim={from:scrollY,to:document.documentElement.scrollHeight-innerHeight,stamp:ms,tour:true,duration:Math.max(55000,(document.documentElement.scrollHeight-innerHeight-scrollY)/innerHeight*3800)}
  }else cancel()
 }
 }
 if(document.body.classList.contains('inside8')){
  webFrame.style.visibility='hidden';sky4.style.setProperty('--sky','1');resetRide();return
 }
 const p=clamp((scrollY-start)/length),exit=clamp((scrollY-start-length)/stage.offsetHeight)
 let q=clamp((p-.03)/.87)*3
 if(pause)q=Math.round(q)
 update(q,exit)
 const beyond=scrollY-start-length
 const travel=world&&!pause&&beyond>0
 const surface=$('#world')
 if(world){
 surface.style.opacity=travel?'1':String(smooth(.21,.66,q)*(pause?1-smooth(0,.38,exit):1))
 surface.style.visibility=q>.14?'visible':'hidden'
 }
 if(pause&&beyond>stage.offsetHeight*.4)return
 if(!pause){clock+=dt*.001;x+=(X-x)*.065;y+=(Y-y)*.065}
 if(travel)ride(beyond,clock,x,y,ms)
 else if(world&&q>.14)world.render(q,clock,pause?0:x,pause?0:y,0)
 if(!travel){cameraY=scrollY;lastMS=ms;resetRide()}
 if(anim||(!pause&&world&&q>.14&&(!travel||settling)))run()
}
function run(){if(!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
const products=all('.product'),tracks=all('.stages a')
function track(){
 if(!anim&&scrollY<start-1&&document.body.classList.contains('film-active'))return
 let id='home';anchors.forEach(a=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.39)id=a.hash.slice(1)})
 anchors.forEach(a=>{const active=a.hash==='#'+id;if(a.getAttribute('aria-current')!==String(active))a.setAttribute('aria-current',active)})
 const l=document.documentElement.scrollHeight-innerHeight
 $('#progress').style.transform='scaleX('+clamp(scrollY/l)+')'
 let current=0
 products.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.54)current=i})
 tracks.forEach((a,i)=>a.setAttribute('aria-current',current===i))
 run()
}
document.querySelector('.page:last-child a').addEventListener('click',e=>{
 if(pause)return
 e.preventDefault()
 const target=$('#problem')
 const delta=target.getBoundingClientRect().top-parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
 cancel()
 anim={from:scrollY,to:scrollY+delta,stamp:performance.now(),duration:920}
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});run()
})
$('#world').addEventListener('webglcontextlost',()=>{cancel();webFrame.style.visibility='hidden';world=null;frame.classList.remove('rendered');document.body.classList.remove('spatial');resetRide();measure()})
function init(){
 try{world=createInstrument($('#world'));frame.classList.add('rendered');document.body.classList.add('spatial')}catch(e){console.warn('Using readable stills',e)}
 measure()
}
const vis=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');vis.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px'})
all('main>section:not(#journey) h2,.chain article,.product,.folio,.desk,.trio article,.scores article,.quotes article,.rules article,.bars').forEach(el=>{el.classList.add('arrive');vis.observe(el)})
window.addEventListener('pointermove',e=>{X=e.clientX/innerWidth-.5;Y=e.clientY/innerHeight-.5})
window.addEventListener('scroll',track,{passive:true});window.addEventListener('resize',measure);document.addEventListener('visibilitychange',run)
window.addEventListener('load',measure)
window.addEventListener('change8',()=>{cancel();return4=null;measure();track()})
toggle();measure();track();init();new ResizeObserver(measure).observe(document.body)
})();function createInstrument(canvas){
const T=THREE,TAU=2*Math.PI,PI=Math.PI,s=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'}),sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.05,70)
const unit=new T.Group();sc.add(unit)
function put(g,m,x,y,z,parent=unit){const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
function texture(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;let ctx=c.getContext('2d');draw(ctx,w,h)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(6,r.capabilities.getMaxAnisotropy());return map
}
let seed=13;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function grain(c,w,h,spread){const b=c.getImageData(0,0,w,h),d=b.data;for(let i=0;i<d.length;i+=4){const v=(rand()-.5)*spread;d[i]+=v;d[i+1]+=v;d[i+2]+=v}c.putImageData(b,0,0)}
function metal(rgb,power=.7,scale=1){
return new T.ShaderMaterial({uniforms:{base:{value:new T.Vector3(...rgb)},p:{value:power},sz:{value:scale}},
vertexShader:`varying vec3 pos,n,local;void main(){vec4 raw=vec4(position,1.);vec3 norm=normal;
#ifdef USE_INSTANCING
raw=instanceMatrix*raw;
norm=mat3(instanceMatrix)*norm;
#endif
vec4 v=modelViewMatrix*raw;pos=v.xyz;n=normalMatrix*norm;local=position;gl_Position=projectionMatrix*v;}`,
fragmentShader:`uniform vec3 base;uniform float p,sz;varying vec3 pos,n,local;
float hash(vec2 u){vec3 a=fract(u.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
vec3 N=normalize(n),V=normalize(-pos),R=reflect(-V,N);
float f=pow(1.-max(dot(N,V),0.),3.);
float grain=hash(floor((local.xy+local.z*vec2(1.,.829))*sz*178.))-.5;
float brushed=hash(vec2(floor(local.y*sz*420.),floor(local.x*2.+local.z*4.)))-.5;
float w=R.x*.79+R.z*.32+.12*R.y;
float soft=exp(-pow(abs(w+.25)*2.8,2.));
float edge=exp(-pow(abs(R.y-.78)*10.,2.));
float thin=exp(-pow(abs(w-.87)*22.,2.));
float kicker=exp(-pow(abs(R.x+.88)*9.,2.));
vec3 warm=vec3(1.,.59,.33),lilac=vec3(.96,.75,1.);
vec3 a=base*(.73+.5*max(0.,dot(N,normalize(vec3(1.,1.,.4))))+.17*N.y);
a+=p*(soft*.32*lilac+edge*.84*warm+thin*.56*lilac+kicker*.94*warm+f*.53*vec3(1.,.73,.67));
a+=p*(.067*grain+.044*brushed);
gl_FragColor=vec4(a,1.);}`})
}
const chassis=metal([.205,.142,.21],.57),edge=metal([.45,.32,.32],.9),black=metal([.051,.033,.052],.12),silver=metal([.58,.49,.43],1.14),rim=metal([.115,.076,.119],.47)
function rounded(w,h,d,R,b=.03){
 const shape=new T.Shape(),x=w/2-b,y=h/2-b,a=R-b
 shape.moveTo(-x+a,-y);shape.lineTo(x-a,-y);shape.absarc(x-a,-y+a,a,-PI/2,0);shape.lineTo(x,y-a);shape.absarc(x-a,y-a,a,0,PI/2);shape.lineTo(-x+a,y);shape.absarc(-x+a,y-a,a,PI/2,PI);shape.lineTo(-x,-y+a);shape.absarc(-x+a,-y+a,a,PI,1.5*PI)
 const g=new T.ExtrudeGeometry(shape,{depth:d-b*2,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6})
 g.translate(0,0,-d/2+b)
 return g
}
function housing(w,h,d,z,m,R=.25,b=.035){return put(rounded(w,h,d,R,b),m,0,-.95,z)}
housing(4.42,1.65,2.45,-.06,chassis,.27,.055)
housing(4.4,1.64,.05,1.18,black,.26,.012)
housing(4.46,1.675,.195,1.29,edge,.265,.035)
housing(4.43,1.65,.145,1.365,chassis,.255,.03)
housing(3.84,1.213,.044,1.445,rim,.173,.017)
housing(3.76,1.146,.042,1.474,black,.15,.015)
const circle=(rad,h,m,x,y,z)=>put(new T.CylinderGeometry(rad,rad,h,48),m,x,y,z)
for(let x of [-1.7,1.7])for(let z of [-.8,1.02])circle(.225,.135,black,x,-1.817,z)
for(let x of [-2.025,2.025])for(let y of [-1.558,-.342]){
 for(let [z,rad,m] of [[1.44,.102,black],[1.455,.079,silver],[1.468,.059,edge]])circle(rad,.018,m,x,y,z).rotation.x=PI/2
 for(let i=0;i<2;i++)put(new T.BoxGeometry(.083,.018,.007),black,x,y,1.482).rotation.z=i*PI/2+x*y
}
for(let i=0;i<9;i++)put(new T.BoxGeometry(.018,.58,.053),black,-2.21,-.94,-.84+i*.115)
const basic=map=>new T.MeshBasicMaterial({map})
function face(w,h,r,cx,cy,cz,material){
 const g=rounded(w,h,.008,r,.002),ps=g.attributes.position
 for(let i=0;i<ps.count;i++)g.attributes.uv.setXY(i,ps.getX(i)/w+.5,ps.getY(i)/h+.5)
 return put(g,material,cx,cy,cz)
}
const displays=['10:18','11:03'].map((time,j)=>basic(texture(1100,320,(c,w,h)=>{
 const grad=c.createLinearGradient(0,0,0,h);['#985136','#ec995f','#ffc381','#ffcc93','#da8757'].forEach((v,i)=>grad.addColorStop(i/4,v))
 c.fillStyle=grad;c.fillRect(0,0,w,h)
 c.fillStyle='#502523';c.font='bold 28px monospace';c.fillText('L2',46,73);c.font='23px monospace';c.fillText('LOG',46,108)
 c.fillStyle='#3a2321';c.fillRect(45,228,66,27);c.fillRect(111,235,5,12)
 for(let i=0;i<3;i++){c.fillStyle='#ffbe7e';c.fillRect(51+i*20,233,14,17)}
 c.save();c.translate(224,52);c.transform(1,0,-.09,1,0,0)
 function bar(x,y,len,turn,on){c.save();c.translate(x,y);c.rotate(turn);c.beginPath();for(let q of [[0,0],[12,-12],[len-12,-12],[len,0],[len-12,12],[12,12]])c.lineTo(...q);c.closePath();c.fillStyle=on?'#241720':'#692e2116';c.fill();c.restore()}
 for(let ch of time){
 if(ch===':'){c.fillStyle='#241720';for(let y of [61,153]){c.beginPath();c.arc(13,y,13,0,TAU);c.fill()}c.translate(77,0);continue}
 let on=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][+ch]
 ;[[3,0,120,0],[126,3,101,PI/2],[126,111,101,PI/2],[3,215,120,0],[0,111,101,PI/2],[0,3,101,PI/2],[3,107,120,0]].forEach((a,i)=>bar(...a,on.includes('abcdefg'[i])))
 c.translate(182,0)
 }
 c.restore();c.fillStyle='#fff2d523';c.beginPath();c.moveTo(0,0);c.lineTo(405,0);c.lineTo(240,320);c.lineTo(0,320);c.fill()
 c.shadowBlur=18;c.shadowColor='#2e1224';c.lineWidth=16;c.strokeStyle='#3a1526';c.strokeRect(-5,-5,w+10,h+10);grain(c,w,h,8)
})))
const screen=face(3.62,1.05,.11,0,-.95,1.501,displays[0])
const R=1.085,CY=.967,CZ=-.067,WW=2.95
const paperMat=new T.MeshPhongMaterial({color:0xffe5ca,side:T.DoubleSide,shininess:4,specular:0x14100e})
const spool=new T.Group();spool.position.set(0,CY,CZ);unit.add(spool)
const body=put(new T.CylinderGeometry(R,R,WW,144,1,true),paperMat,0,0,0,spool);body.rotation.z=PI/2
const rings=texture(1024,1024,c=>{
 c.fillStyle='#ffebd7';c.fillRect(0,0,1024,1024)
 for(let i=187;i<512;i+=1+rand()*2.3){c.strokeStyle='rgba(88,43,18,'+(.08+.38*rand())+')';c.lineWidth=rand()*1.6+.25;c.beginPath();c.arc(512,512,i,0,TAU);c.stroke()}
 for(let i=0;i<9;i++){c.strokeStyle='#9b603b36';c.lineWidth=2;c.beginPath();c.arc(512,512,177+i*1.9,0,TAU);c.stroke()}
 grain(c,1024,1024,27)
})
const end=new T.MeshPhongMaterial({map:rings,side:T.DoubleSide,shininess:6,specular:0x21170f})
for(const side of [-1,1]){
 const g=new T.RingGeometry(.372,R,150);let v=g.attributes.position
 for(let i=0;i<v.count;i++)g.attributes.uv.setXY(i,v.getX(i)/(R*2)+.5,v.getY(i)/(R*2)+.5)
 put(g,end,side*WW*.5,0,0,spool).rotation.y=side*PI/2
 put(new T.RingGeometry(.322,.375,144),new T.MeshPhongMaterial({color:0x936344}),side*(WW*.5+.002),0,0,spool).rotation.y=side*PI/2
}
const core=texture(32,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);['#965430','#48271a','#160e16','#160e16','#48271a','#965430'].forEach((col,i)=>g.addColorStop(i/5,col));c.fillStyle=g;c.fillRect(0,0,w,h);grain(c,w,h,22)})
put(new T.CylinderGeometry(.322,.322,WW,72,1,true),new T.MeshPhongMaterial({map:core,side:T.DoubleSide}),0,0,0,spool).rotation.z=PI/2
const label=texture(1024,1536,(c,w,h)=>{
 c.fillStyle='#fff4e3';c.fillRect(0,0,w,h)
 for(let j=0;j<2;j++){
 c.save();c.translate(0,768*j)
 c.fillStyle='#261d21';c.font='bold 40px monospace'
 c.fillText('PACK LINE   /   P7',84,92);c.fillText(j?'S-17':'S-38',831,92)
 c.fillRect(84,124,854,4)
 c.font='bold 318px Arial';c.textAlign='center';c.fillText(j?'10:42':'11:27',512,425,864)
 for(let i=97;i<923;){let size=3*Math.ceil(rand()*4);c.fillRect(i,496,size,142);i+=size+3*Math.ceil(rand()*3)}
 c.font='35px monospace';c.fillText('R E D   C A B B A G E   S L A W',512,696,845)
 for(let i=0;i<1024;i+=21){c.fillStyle='#bdab97';c.fillRect(i,754,10,2)}c.restore()
 }
 grain(c,w,h,22)
})
label.wrapT=T.RepeatWrapping
const strip=new T.PlaneGeometry(WW,1,48,145),mat=new T.MeshPhongMaterial({map:label,side:T.DoubleSide,shininess:7,specular:0x151012})
const paper=put(strip,mat,0,0,0)
function unwind(amount,t){
 const a=strip.attributes.position,uv=strip.attributes.uv
 const len=3.11,top=-.31
 for(let i=0;i<a.count;i++){
 const u=uv.getX(i),v=uv.getY(i),d=len*(1-v),angle=top+d/(R+.009),cut=1.22,theta=Math.min(cut,angle),k=Math.max(0,angle-cut)*(R+.009)
 const curl=.52+.24*Math.sin(amount*PI)+.06*Math.sin(t*.78)
 const yy=CY+(R+.009)*Math.cos(theta)-k*Math.sin(cut)+k*k*k*.21+Math.pow(k,2)*(u-.5)*.065
 const zz=CZ+(R+.009)*Math.sin(theta)+k*Math.cos(cut)+k*k*curl+.038*Math.pow(k,2)*Math.sin(u*5+t*.5)
 a.setXYZ(i,(u-.5)*WW,yy,zz)
 }
 a.needsUpdate=true;strip.computeVertexNormals();label.repeat.y=.624;label.offset.y=amount*.5-.021;spool.rotation.x=amount*2.2
}
const shadow=texture(512,512,c=>{let g=c.createRadialGradient(256,256,0,256,256,255);g.addColorStop(0,'#09030bff');g.addColorStop(.5,'#100512aa');g.addColorStop(1,'#17091700');c.fillStyle=g;c.fillRect(0,0,512,512)})
const shade=(w,d,y,z,opacity)=>{let a=put(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,opacity}),0,y,z);a.rotation.x=-PI/2;return a}
shade(7.52,5.3,-1.89,0,.92);shade(4.93,1.8,-.108,0,.98)
sc.add(new T.HemisphereLight(0xffede1,0xde96b3,1.38))
for(let [x,y,z,color,power] of [[-6,4,2,0xffb378,2.13],[4,4,3,0xfff1e5,1.27],[2,3,-4,0xfbbafa,2.52]]){
 let l=new T.DirectionalLight(color,power);l.position.set(x,y,z);sc.add(l)}
 const pts=[],tint=[],N=106,M=222
 for(let j=0;j<N;j++)for(let i=0;i<M;i++)for(let k=0;k<2;k++){pts.push((i+k)/M*TAU,j/(N-1),0)}
 const waveGeo=new T.BufferGeometry();waveGeo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const waveMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},op:{value:0},warp:{value:0}},
 vertexShader:`
 uniform float t,warp;
 varying vec3 shade;
 void main(){
 float a=position.x, u=position.y;
 float h=a+t*.17;
 float q=.88+.36*u+.14*sin(3.*h-3.1*u)+.09*cos(2.*h+u*2.)+.045*sin(6.*a+2.*u+t*.35);
 vec3 p=vec3(q*cos(a),q*sin(a)*.94,.38*sin(2.*a+4.*u+t*.4)+.19*cos(3.*h));
 p.xy+=vec2(.105*cos(a*2.+u*5.+t*.22),.16*sin(a*2.-u*5.+t*.2));
 p.z+=warp*cos(a*4.+u)*.3;
 float f=.5+.5*cos(a+.7+u*.84+t*.15);
 shade=mix(vec3(1.,.54,.31),vec3(.7,.36,.93),f);
 shade=mix(shade,vec3(1.,.87,.82),.75*pow(abs(sin(a*2.+u*2.+t*.15)),5.));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`varying vec3 shade;uniform float op;void main(){gl_FragColor=vec4(shade,op*.83);}`})
 const wave=new T.LineSegments(waveGeo,waveMat);sc.add(wave);wave.frustumCulled=false

const rig=new T.Group(),sheets=new T.Group()
sc.add(rig);rig.add(sheets)
function joint(parent){const g=new T.Group();parent.add(g);return g}
function optic(color,alpha){
 return new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{clr:{value:new T.Color(...color)},alpha:{value:alpha}},
 vertexShader:`varying vec3 N,P,Q;void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;P=p.xyz;Q=position;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec3 N,P,Q;uniform vec3 clr;uniform float alpha;
 void main(){
 vec3 n=normalize(N),v=normalize(-P),d=reflect(-v,n);
 float rim=pow(1.-abs(dot(n,v)),2.);
 float u=d.x*.76+d.y*.35+d.z*.34+Q.y*.077;
 float strip=exp(-pow(abs(u-.4)*9.,2.))+.85*exp(-pow(abs(u+.62)*37.,2.));
 float pink=exp(-pow(abs(d.y-.6)*4.,2.));
 vec3 reflectance=mix(vec3(.8,.5,1.),vec3(1.,.72,.42),.5+.5*sin(Q.x*1.3+Q.y*.9));
 vec3 rgb=clr*(.8+.21*Q.x)+reflectance*(rim*.78+pink*.19)+strip*vec3(.95,.79,.68)*.54;
 gl_FragColor=vec4(rgb,alpha+.53*rim+.29*strip+.13*pink);}`})
}
const violetGlass=optic([.47,.24,.61],.53),peachGlass=optic([.80,.39,.28],.63)
const layers4=[],plateGeo=rounded(3.56,2.34,.139,.19,.032)
for(let j=0;j<3;j++){
 let layer=joint(sheets);layers4.push(layer)
 let slab=put(plateGeo,j===0?peachGlass:violetGlass,0,0,0,layer);slab.renderOrder=2+j*2
 let ink=texture(1024,672,(c,w,h)=>{
 c.fillStyle='#fff1d9';c.strokeStyle='#ffdfc4';c.lineWidth=2
 c.beginPath();c.roundRect(19,19,w-38,h-38,42);c.stroke()
 c.fillRect(65,127,894,2)
 c.font='bold 28px monospace';c.fillText(['03   /   SHIFT LOG','02   /   LOGGER','01   /   LABEL'][j],72,90);c.fillText('BT-024',842,90)
 if(j===2){
 c.font='bold 190px Arial';c.fillText('10:42',60,356);c.font='bold 38px monospace';c.fillText('S-17',804,350)
 for(let k=74;k<950;){let u=3+Math.floor(rand()*9);c.fillRect(k,425,u,158);k+=u+3+rand()*7}
 }else if(j===1){
 for(let k=0;k<16;k++)c.fillRect(73+k*58,199,1,375)
 for(let k=0;k<7;k++)c.fillRect(73,199+k*63,872,1)
 c.beginPath();for(let k=0;k<872;k++){let y=444-65*Math.sin(k*.015)-107*Math.exp(-((k-530)**2)/2233)-Math.sin(k*.056)*21;c.lineTo(74+k,y)}
 c.lineWidth=6;c.stroke();c.font='bold 52px monospace';c.fillText('10:18',71,263)
 }else{
 c.font='bold 39px monospace';['Start time                ––:––','Scan                       S-17','Review                     OPEN'].forEach((a,i)=>{c.fillText(a,74,247+i*141);c.fillRect(74,286+i*141,873,2)})
 }
 })
 let print=put(new T.PlaneGeometry(3.5,2.29),new T.MeshBasicMaterial({map:ink,transparent:true,depthWrite:false,side:T.DoubleSide}),0,0,.074,layer)
 print.renderOrder=3+j*2
}
function introBounds(){
 let rect=document.querySelector('#scene')
 return [rect.offsetHeight,rect.offsetTop+parseFloat(getComputedStyle(document.querySelector('.screen')).top)]
}
function projectIntro(){
 let [height,top]=introBounds(),ratio=height/canvas.clientHeight
 cam.projectionMatrix.elements[5]*=ratio
 cam.projectionMatrix.elements[9]=(2*top+height)/canvas.clientHeight-1
}
const blend4=(a,b,v)=>a+(b-a)*v
// The only post-intro scene is the evidence stack. Keep it in the page grid.
function travel({h,w,y,x,diam,scroll,weights,intro,time}){
 unit.visible=false;wave.visible=intro<1;rig.visible=!wave.visible
 const introShot=wave.visible
 if(introShot){
 const [hh,top]=introBounds(),mobile=w<=760&&!(h<=590&&w>600)
 const vh=Math.max(6.4,(mobile?6.35:11.9)*hh/w)
 const dist=vh*40/20.25*.625
 cam.aspect=w/hh;cam.fov=2*Math.atan(20.25/80)*180/PI
 cam.position.set(0,0,dist);cam.lookAt(0,0,0);cam.updateProjectionMatrix()
 cam.projectionMatrix.elements[8]=mobile?0:-.452
 if(introShot)projectIntro()
 cam.projectionMatrix.elements[9]-=intro*.95
 wave.quaternion.copy(cam.quaternion);wave.rotateY(.17*Math.sin(time*.29)+intro*.39)
 wave.rotateZ(.45+.036*time+intro*.32)
 wave.scale.setScalar(Math.min(vh,vh*cam.aspect*(mobile?1:.55))*(.206+.19*intro))
 waveMat.uniforms.t.value=time;waveMat.uniforms.warp.value=intro;waveMat.uniforms.op.value=1-s(.03,.92,intro)
 }else{
 const t=Math.max(-1,Math.min(1,scroll*1.9)),ang=-.62+.38*t
 const elevation=.32-.18*t,fl=54-7*t*t
 const radius=4.65*h/diam*fl/20.25*(1+.13*t*t)
 cam.aspect=w/h;cam.fov=2*Math.atan(20.25/(2*fl))*180/PI
 cam.position.set(Math.sin(ang)*Math.cos(elevation),Math.sin(elevation),Math.cos(ang)*Math.cos(elevation)).multiplyScalar(radius)
 cam.lookAt(0,0,0);cam.rotateZ(-.13+.12*t);cam.updateProjectionMatrix()
 cam.projectionMatrix.elements[8]=1-2*x;cam.projectionMatrix.elements[9]=2*y-1
 layers4.forEach((obj,j)=>{
 const weight=weights[2-j],at=j-1
 const baseline=at*.56-.42
 const lead=1-weight
 obj.position.set(at*.28*lead-.37*lead,at*.27*lead-.1*lead,(baseline-.07)*lead+weight*.92)
 obj.position.x+=Math.sin(PI*weight)*(j===2?1:-1)*1.17
 obj.rotation.set(.03*at*lead,.11*weight,-.085+at*.116*lead+.18*t*lead)
 obj.scale.setScalar(.93+.07*weight)
 obj.children.forEach((mesh,i)=>mesh.renderOrder=2+j*2+i+(weight>.51?10:0))
 })
 }
 r.render(sc,cam)
}

let W,H,aspect
let highRes=1;function rate(low){const v=low?Math.min(highRes,.9,Math.sqrt(326000/(W*canvas.clientHeight))):highRes;if(Math.abs(v-r.getPixelRatio())>.04)r.setPixelRatio(v)};let previousSize='';function resize(){let host=document.querySelector('#scene')
 W=canvas.clientWidth;H=host.clientHeight;aspect=W/H;let key=[W,H,canvas.clientHeight,devicePixelRatio].join('-');if(key===previousSize)return;previousSize=key;highRes=Math.min(2,devicePixelRatio,Math.sqrt(1800000/(W*canvas.clientHeight)));r.setPixelRatio(highRes);r.setSize(W,canvas.clientHeight,false)}
resize()
function render(q,t,mx,my,exit){
 rig.visible=false;unit.scale.setScalar(1);unit.rotation.y=0;
 const mobile=innerWidth<=760&&!(innerHeight<=590&&innerWidth>600),fly=s(.12,.97,q),feed=s(1.36,1.64,q),spiral=s(2.17,2.91,q)
 let turn=-.48+(fly-1)*.7+.83*s(.96,2.08,q)+.7*spiral+mx*.14
 let tilt=.208+.13*(1-fly)+.11*Math.sin(PI*feed)+my*.076+.012*Math.sin(t*.5)
 const f=38+12*fly+5*feed-15*spiral,gate=20.25
 cam.aspect=aspect;cam.fov=2*Math.atan(gate/(2*f))*180/PI
 const viewH=Math.max(6.4,(mobile?6.35:11.9)/aspect)
 let dist=viewH*f/gate*(1+.34*(1-fly)-.035*feed-.34*spiral)
 cam.position.set(Math.sin(turn)*Math.cos(tilt),Math.sin(tilt),Math.cos(turn)*Math.cos(tilt)).multiplyScalar(dist)
 cam.lookAt(0,0,0);cam.updateProjectionMatrix();cam.projectionMatrix.elements[8]=mobile?0:-.452;cam.updateMatrixWorld()
 unit.visible=q<2.86
 if(unit.visible){
  unit.position.set(0,-.05-4.6*(1-fly)-s(2.27,2.85,q)*5.8,.08)
  screen.material=displays[feed<.5?0:1]
  unwind(feed,t)
 }
 wave.visible=q>2.19
 if(wave.visible){
 wave.quaternion.copy(cam.quaternion);wave.rotateY(.17*Math.sin(t*.29)+.94*(1-spiral));wave.rotateZ(.45*spiral+.036*t)
 wave.scale.setScalar(Math.min(viewH,viewH*aspect*(mobile?1:.55))*(.099+.107*spiral+exit*.18))
 waveMat.uniforms.op.value=s(2.19,2.85,q)*(1-s(.02,.52,exit));waveMat.uniforms.t.value=t;waveMat.uniforms.warp.value=1-spiral
 }
 projectIntro()
 r.render(sc,cam)
}
return {resize,render,travel,rate}
}
;(()=>{
 const sky=document.getElementById('sky'),canvas=document.getElementById('river'),pen=canvas.getContext('2d')
 const still=()=>document.body.classList.contains('paused')
 const clamp=x=>Math.max(0,Math.min(1,x)),blend=(a,b,t)=>a+(b-a)*t
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 const heads=[...document.querySelectorAll('main>section:not(#journey),#foot3')]
 const points=[...document.querySelectorAll('.ink7,.factory3')]
 let frame=0,then=0,nowY=scrollY,phase=0,w,h,cues=[],marks=[],dirty=true,ink,shine
  let fields9=[],darkInk9,light9=false
 const home9={
  journey:['#23132b','#41203d','night'],
  problem:['#ffad89','#ffe1c9','sun'],
  demo:['#ffefe2','#fffaf0','paper'],
  solution:['#fffaf0','#f5e9e6','paper'],
  products:['#f4e6ec','#decce9','draft'],
  platform:['#43254e','#26152e','night'],
  solutions:['#28172e','#42233b','night'],
  uses:['#402239','#522f55','night'],
  resources:['#d7c1e0','#eee1ef','contour'],
  results:['#efe5f2','#f5edf6','graph'],
  reviews:['#f5edf6','#e8cfdc','contour'],
  trust:['#ead2dd','#ffe3d0','contour'],
  pricing:['#ffe3d0','#ffc5a8','sun'],
  company:['#602840','#2b1529','night'],
  faq:['#2d162e','#47254e','night'],
  request:['#51234d','#3a1c37','evening'],
  foot3:['#28152c','#170c1a','night']
 }
 const themes9={
  'sign-in':['#24162f','#63304d','evening'],
  'clock-inventory':['#fff7e9','#e6daec','draft'],
  'timeline-recovery':['#140f29','#32204d','beam'],
  'shift-handoff':['#ffbb94','#ffe6c9','fold'],
  'exception-archive':['#624257','#352539','archive'],
  workbench:['#f8f5f1','#ebe8ef','graph'],
  pilot:['#4a1027','#701d34','wine'],
  plans:['#fff1df','#ffe1cb','sun'],
  about:['#2b1422','#402438','night'],
  contact:['#402048','#a94455','evening'],
  'privacy-notice':['#eee8f4','#e5daed','contour']
 }
 const follow9={workbench:{demo:['#ebe8ef','#faf7ef','graph']},pilot:{results:['#701d34','#411323','wine'],trust:['#411323','#42182e','wine'],request:['#42182e','#271625','night']},contact:{request:themes9.contact},'privacy-notice':{trust:['#e5daed','#e0cde4','contour']}}
 const pale9=type=>['draft','sun','contour','graph','fold','paper'].includes(type)
 function palette9(){
  const route=document.body.dataset.chapter||''
  const nodes=[document.querySelector('#journey'),...heads].filter(n=>n.offsetHeight&&!(route==='contact'&&n.id==='request'))
  const wash=document.getElementById('wash9')
  fields9=nodes.map(n=>{
   const [a,b,type]=follow9[route]?.[n.id]||themes9[n.id]||home9[n.id]
   const bright=pale9(type)
   n.classList.toggle('milk9',bright)
   return {n,a,b,type,bright}
  })
  const stops=[]
  fields9.forEach((f,i)=>{
   const prev=fields9[i-1],next=fields9[i+1]
   f.n.classList.toggle('dawn9',!!prev&&prev.bright!==f.bright)
   f.n.classList.toggle('dusk9',!!next&&next.bright!==f.bright)
  })
  fields9.forEach((f,i)=>{
   const rect=(f.n.id==='contact'?f.n.parentElement:f.n).getBoundingClientRect()
   f.y=rect.top+scrollY;f.bottom=rect.bottom+scrollY
   const prev=fields9[i-1],next=fields9[i+1]
   const range=Math.min(122,h*.14,w*.125)
   const before=prev?.bright!==f.bright&&prev?range:Math.min(42,range)
   const after=next?.bright!==f.bright&&next?range:Math.min(42,range)
   const start=f.n.id==='problem'?range*1.45:before
   stops.push(f.a+' '+Math.round(f.y+start)+'px')
   stops.push(f.b+' '+Math.round(f.bottom-Math.min(after,rect.height*.26))+'px')
  })
  wash.style.backgroundImage='linear-gradient(to bottom,'+stops.join(',')+')'
  darkInk9=pen.createLinearGradient(0,0,w,h*.56)
  darkInk9.addColorStop(0,'#d95032');darkInk9.addColorStop(.52,'#753651');darkInk9.addColorStop(1,'#784cb5')
  nav9()
 }
 function nav9(){
  const y=scrollY+46
  const field=fields9.find(f=>y<f.bottom)||fields9.at(-1)
  document.querySelector('header').classList.toggle('porcelain9',!!field?.bright)
  document.querySelector('.side')?.classList.toggle('plum9',!!fields9.find(f=>scrollY+h/2<f.bottom)?.bright)
 }
 window.addEventListener('scroll',nav9,{passive:true})
 function texture9(scroll,t,paused){
  const y=scroll+h*.49
  const field=fields9.find(f=>y<f.bottom)||fields9.at(-1)
  if(!field)return 1
  const idx=fields9.indexOf(field)
  light9=field.bright
  const type=field.type
  
  const sectionMix=ease(Math.min(field.bottom-y,idx===0?h:y-field.y)/(.34*h))
  const depth=paused?0:scroll/h
  const z=t+depth*.88
  const soft=(x,y,r,col)=>{
   const g=pen.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,col);g.addColorStop(1,'transparent')
   pen.fillStyle=g;pen.fillRect(x-r,y-r,2*r,2*r)
  }
  pen.save()
  pen.globalAlpha=sectionMix*(flight10?ease((performance.now()-flight10.start)/flight10.duration):1)
  if(type==='draft'||type==='graph'){
   pen.strokeStyle=type==='draft'?'#82537832':'#694d6821';pen.lineWidth=.64
   const step=type==='draft'?43:32,dx=Math.sin(t*.55)*10
   pen.beginPath()
   for(let x=dx;x<w;x+=step){pen.moveTo(x,0);pen.lineTo(x,h)}
   for(let v=-(depth*62%step);v<h;v+=step){pen.moveTo(0,v);pen.lineTo(w,v)}
   pen.stroke()
   if(type==='draft'){
    soft(w*(.72+.12*Math.sin(t*.64)),h*.56,w*.44,'#a887e24b')
    pen.strokeStyle='#aa698b61';pen.beginPath()
    const x=w*(.7+.18*Math.sin(z*.53))
    pen.moveTo(x,0);pen.lineTo(x,h);pen.stroke()
   }
  }else if(type==='contour'||type==='sun'){
   const isSun=type==='sun',rx=isSun?.86:.97
   const x=rx*w+Math.sin(z*.54)*w*.09,v=h*(.43+.21*Math.sin(z*.4))
   soft(x,v,Math.max(.54*w,h*.64),isSun?'#ff92694d':'#b87ecc45')
   pen.strokeStyle=isSun?'#b6553938':'#78548830';pen.lineWidth=.84
   pen.beginPath()
   for(let j=0;j<30;j++){
    const r=w*(.12+j*.019)
    pen.moveTo(x+r,v);pen.ellipse(x,v,r,r*(1.27+.22*Math.cos(z*.34+j*.049)),0,0,Math.PI*2)
   }
   pen.stroke()
  }else if(type==='fold'){
   for(let j=0;j<7;j++){
    const v=h*(.13+j*.145+.047*Math.sin(z+j*.38))
    const shade=pen.createLinearGradient(0,v-.2*h,0,v+.24*h)
    shade.addColorStop(0,'#ffd7b3');shade.addColorStop(.7,'#ffad8311');shade.addColorStop(1,'transparent')
    pen.fillStyle=shade;pen.strokeStyle='#bd604030';pen.beginPath();pen.moveTo(-10,v-h*.08)
    pen.bezierCurveTo(w*.32,v+h*.48,w*.62,v-h*.42,w+10,v+h*.09)
    pen.stroke();pen.lineTo(w+10,h);pen.lineTo(-10,h);pen.fill()
   }
  }else if(type==='archive'){
   const x=w*(.5+.36*Math.cos(t*.5))
   soft(x,h*.2,w*.58,'#edb8cd3d')
   pen.strokeStyle='#ffd5b925';pen.lineWidth=1
   pen.beginPath()
   for(let j=0;j<20;j++){let b=w*.08*j-60+Math.sin(z*.3)*21;pen.moveTo(b,-10);pen.lineTo(b-w*.14,h)}
   pen.stroke()
  }else if(type==='wine'||type==='evening'||type==='beam'){
   const isBeam=type==='beam'
   soft(w*(.24+.24*Math.cos(z*.61)),h*.66,Math.max(w*.52,h*.65),isBeam?'#6d4edc70':type==='wine'?'#e6483d56':'#eb5c7750')
   soft(w*.9,h*(.35+.24*Math.cos(z*.73)),w*.59,isBeam?'#c7569860':type==='wine'?'#96194785':'#ff884976')
   if(type==='wine'||isBeam){
    pen.strokeStyle=isBeam?'#ddc3ff23':'#ffd7c023'
    pen.beginPath()
    for(let i=0;i<w;i+=22){const a=23+31*(1+Math.sin(i/120+z));pen.moveTo(i,h*.53-a);pen.lineTo(i,h*.53+a)}
    pen.stroke()
   }
  }
  pen.restore()
  const strength={contour:.18,sun:.3,fold:.19,draft:.24,paper:.22,graph:.14,archive:.45,beam:1.25,wine:.55,night:1,evening:.82}
  const other=fields9[y-field.y<field.bottom-y?idx-1:idx+1]
  return blend(other&&field.bright!==other.bright?.01:.4,strength[type]||.6,ease(sectionMix))
 }

 function map(){
  palette9()
  const at=n=>{const b=n.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+scrollY+b.height*+(n.dataset.meet||.69),width:b.width}}
  cues=heads.filter(n=>n.offsetHeight).map(n=>n.getBoundingClientRect().top+scrollY)
  marks=points.filter(n=>n.offsetHeight).map(at)
  dirty=false
 }
 function size(){
  w=sky.clientWidth;h=sky.clientHeight
  if(!w||!h)return
  const d=Math.min(devicePixelRatio,1.55,Math.sqrt(2480000/(w*h)))
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  pen.setTransform(d,0,0,d,0,0)
  ink=pen.createLinearGradient(0,0,w,h*.38)
  ;['#fea87e','#ffd0bb','#e3a6d7','#bd90e5','#f49f92'].forEach((c,i)=>ink.addColorStop(i*.25,c))
  shine=pen.createRadialGradient(0,0,1,0,0,w*.51)
  shine.addColorStop(0,'rgba(254,141,89,.25)');shine.addColorStop(.54,'rgba(212,112,157,.09)');shine.addColorStop(1,'rgba(188,117,201,0)')
  dirty=true;wake()
 }
  // Reuse the live path, including its current bend and the point where it touches the drawing.
 let last10=null, flight10=null, preparing10=null
 const view10=()=>document.getElementById('wash9')
 window.addEventListener('departure10',()=>{
  preparing10={geometry:last10,paint:view10().style.backgroundImage,height:view10().offsetHeight,offset:scrollY}
 })
 window.addEventListener('arrival10',e=>{
  if(!preparing10||still())return
  const old=preparing10
  preparing10=null
  const prior=document.getElementById('prior10')
  prior.style.backgroundImage=old.paint
  prior.style.backgroundSize='100% '+old.height+'px'
  prior.style.backgroundPosition='0 '+(-old.offset)+'px'
  prior.getAnimations().forEach(a=>a.cancel())
  const fade=prior.animate([{opacity:1},{opacity:0}],{duration:e.detail*.83,easing:'cubic-bezier(.29,.08,.21,1)'})
  fade.onfinish=()=>{prior.style.backgroundImage='none'}
  flight10={from:old.geometry,start:performance.now(),duration:e.detail}
  nowY=scrollY;dirty=true;wake()
 })
 window.addEventListener('finish10',()=>{
  const prior=document.getElementById('prior10')
  prior.getAnimations().forEach(a=>a.cancel())
  prior.style.backgroundImage='none'
  flight10=null;preparing10=null
 })
 function crossRiver10(ms,geometry){
  const f=flight10
  last10=geometry
  if(!f||!f.from||still())return
  const t=clamp((ms-f.start)/f.duration),from=f.from
  if(t>=1){flight10=null;return}
  const pulse=Math.sin(Math.PI*t)**2
  const move=ease(t)
  const toX=geometry.x
  const side=toX>from.x?1:-1
  const x=blend(from.x,toX,move)+side*.09*w*Math.sin(2*Math.PI*t)
  for(let j=0;j<geometry.spine.length;j++){
   const off=(j-1)/(geometry.spine.length-3)*1.18-.09
   const u=ease((t-.19*clamp(side>0?off:1-off))/.81)
   const delta=off-x/w
   const swell=Math.exp(-9*delta*delta)*pulse
   geometry.spine[j]=blend(from.spine[j],geometry.spine[j],u)-h*.105*swell
   geometry.spread[j]=blend(from.spread[j],geometry.spread[j],u)+h*.45*pulse*Math.sin(6.2*delta)
   geometry.braid[j]=blend(from.braid[j],geometry.braid[j],u)
  }
  geometry.x=x
  geometry.strength=blend(from.strength,geometry.strength,move)+pulse*1.35
  geometry.pulse=pulse
  geometry.t=t
 }
 function highlight10(g,count,span){
  if(!g.pulse)return
  const x=clamp((g.x/w+.09)/span/count)*count,i=Math.min(count-1,Math.floor(x))+1
  const a=g.spine,u=x-i+1,v=1-u
  const y=v*v*v*a[i]+3*v*v*u*(a[i]+(a[i+1]-a[i-1])/6)+3*v*u*u*(a[i+1]-(a[i+2]-a[i])/6)+u*u*u*a[i+1]
  pen.save()
  pen.globalAlpha=g.pulse
  const halo=pen.createRadialGradient(g.x,y,0,g.x,y,48)
  halo.addColorStop(0,'#ffe9d8');halo.addColorStop(.12,'#ffb783ad');halo.addColorStop(1,'#fa776000')
  pen.fillStyle=halo;pen.fillRect(g.x-48,y-48,96,96)
  pen.beginPath();pen.arc(g.x,y,3.4,0,Math.PI*2);pen.fillStyle='#fff9e9';pen.fill()
  pen.beginPath();pen.arc(g.x,y,8+g.t*14,0,Math.PI*2);pen.strokeStyle=light9?'#9f405b':'#ffb686';pen.lineWidth=1;pen.stroke()
  pen.restore()
 }

 function draw(ms){
  frame=0;if(document.hidden||!w||!h||document.body.classList.contains("film-active"))return
  const rest=still(),target=Math.max(0,scrollY)
  const drift=Math.abs(target-nowY),dt=Math.min(60,Math.max(1,ms-then))
  if(!flight10&&!rest&&drift<.5&&dt<30&&!dirty){wake();return}
  then=ms
  if(dirty)map()
  nowY=rest||drift>h*1.45?target:blend(nowY,target,1-Math.exp(-dt/94))
  phase=rest?0:phase+dt*.00032
  const pos=rest?0:nowY/h
  const middle=nowY+h*.5
  let cut=0,crossY=0,sign=0,landing=null,weight=0
  if(!rest){
   cues.forEach((y,i)=>{const e=ease(1-Math.abs(y-middle)/(.54*h));cut+=e;crossY+=(y-nowY)/h*e;sign+=(i%2?e:-e)})
   marks.forEach(m=>{const e=ease((.53-Math.abs(m.y-middle)/h)/.34);if(e>weight){weight=e;landing=m}})
  }
  const beat=(1-weight)*Math.min(1,cut),side=sign/(cut||1)
  const z=pos*.79+phase, swing=Math.sin(z*.73)
  const scale=Math.min(.99,Math.max(.5,w/h*.72))
  const midY=blend(.51+.072*Math.cos(z),crossY/(cut||1),beat*.88)
  const glowX=blend(.5+.42*swing,landing?landing.x/w:0,weight)
  const tipY=landing?(landing.y-nowY-Math.min(.1*h,Math.max(-.1*h,target-nowY)))/h:.5
  pen.clearRect(0,0,w,h); const factor9=texture9(target,phase,rest);
  pen.save();pen.translate(w*glowX,h*blend(midY,tipY,weight));pen.scale(1.25,.72)
  pen.globalAlpha=.34+.66*Math.max(beat,weight);pen.fillStyle=shine;pen.fillRect(-w,-w,2*w,2*w);pen.restore()
  // A continuous family of cubic curves. The filaments narrow to a single line at the illustration.
  const n=w<540?37:53,stop=18,span=1.18/stop
  const spine=[],spread=[],braid=[]
  for(let j=-1;j<=stop+1;j++){
   const f=j*span-.09,v=f*6.25+z*.66
   let gather=0
   if(landing){
    const extent=(landing.width*.425)/w
    gather=weight*ease((extent+.29-Math.abs(f-landing.x/w))/.34)
   }
   const curl=Math.sin(v*1.13)+.339*Math.sin(2*v+.39*phase)
   const wave=midY+scale*(.18*curl+.062*Math.sin(v*1.79-1.12*phase))
   const cross=midY+scale*side*(.27*Math.sin((f-.5)*4.95)+.084*Math.sin((f-.5)*8+phase*.63))
   spine.push(h*blend(blend(wave,cross,beat*.92),tipY,gather))
   spread.push(h*scale*(1-.975*gather)*(.395*Math.sin(v*1.37+phase*.48)+beat*.23*Math.cos(f*7.7)))
   braid.push(h*scale*.23*(1-gather)*Math.cos(v*1.47-z*.53))
  }
  const geometry10={spine,spread,braid,x:landing?landing.x:w*glowX,strength:factor9}
  crossRiver10(ms,geometry10)
  pen.lineWidth=w<540?.82:.79;pen.strokeStyle=light9?darkInk9:ink
  const stripe=Array(stop+3)
  for(let j=0;j<n;j++){
   const u=j/(n-1)-.5
   for(let m=0;m<stripe.length;m++)stripe[m]=spine[m]+u*spread[m]+u*u*braid[m]
   pen.beginPath();pen.moveTo(-w*.09,stripe[1])
   for(let m=1;m<=stop;m++){
    const f=(m-1)*span-.09
    pen.bezierCurveTo(w*(f+span/3),stripe[m]+(stripe[m+1]-stripe[m-1])/6,w*(f+span*2/3),stripe[m+1]-(stripe[m+2]-stripe[m])/6,w*(f+span),stripe[m+1])
   }
   pen.globalAlpha=(.116+.095*Math.abs(u)+beat*.063)*geometry10.strength
   pen.stroke()
   if(!rest&&j===Math.floor(n*.44)){
    pen.save();pen.globalAlpha=(.55+.29*beat)*geometry10.strength;pen.setLineDash([w*.055,w*1.56]);pen.lineDashOffset=-w*(phase*.49+pos*.42);pen.lineWidth=1.7;pen.strokeStyle=light9?'#964057':'#ffcfac';pen.stroke();pen.restore()
   }
  }
  highlight10(geometry10,stop,span)
  if(!rest)wake()
 }
 function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
 const resize=new ResizeObserver(()=>{dirty=true;wake()})
 heads.forEach(n=>resize.observe(n));resize.observe(document.getElementById('journey'))
 new ResizeObserver(size).observe(sky)
 new MutationObserver(()=>{dirty=true;wake()}).observe(document.body,{attributeFilter:['class']})
 window.addEventListener('change8',()=>{if(w&&h)map();dirty=true;wake()});document.addEventListener('visibilitychange',wake);window.addEventListener('pageshow',size)
 size()
 // Keep the file shown in the illustration in sync with the accessible FAQ filter.
 const buttons=[...document.querySelectorAll('#faq .switch3 button')],shelf=document.querySelector('.files7')
 function tab(){
  const idx=Math.max(0,buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'))
  shelf.style.setProperty('--place',(90+109*idx)+'px')
  shelf.querySelectorAll('.shelf7>g').forEach((g,i)=>g.classList.toggle('lift7',i===idx))
 }
 new MutationObserver(tab).observe(buttons[0].parentElement,{subtree:true,attributeFilter:['aria-pressed']});tab()
 const viewport=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>target.classList.toggle('moving7',isIntersecting)),{rootMargin:'30px'})
 points.forEach(p=>viewport.observe(p))
})();
