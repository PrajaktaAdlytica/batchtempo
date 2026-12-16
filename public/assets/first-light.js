(()=>{// First Light · fixed-time virtual camera. A perspective push through the last window.
function firstLight(canvas,kitchen,crest,sky){
const tau=Math.PI*2, {sin,cos,abs,exp,pow,min,max,floor,sqrt}=Math
const clamp=x=>max(0,min(x,1)),mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
let seed=18
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let c=canvas.getContext('2d',{willReadFrequently:true})
function layer(w,h,fn){
 let dest=c,l=document.createElement('canvas');l.width=w;l.height=h;c=l.getContext('2d',{willReadFrequently:true});fn();c=dest;return l
}
function fill(x,y,w,h,s){c.fillStyle=s;c.fillRect(x,y,w,h)}
function grad(a,b,...cols){let g=c.createLinearGradient(0,a,0,b);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function disc(x,y,r,s){c.fillStyle=s;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');fill(x-r,y-r,2*r,2*r,g)}
function line(x,y,X,Y,s,w=1){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function shape(d,s){c.fillStyle=s;c.fill(new Path2D(d))}
const noise=Array.from({length:65536},rand)
seed=3730373184 // continue the same skyline after the precomputed clouds
const shore=640
function block(x,y,w,h,tone,side,detail){
 fill(x,y,w,h,tone);fill(x+(x<1110?w*.78:0),y,w*.22,h,side)
 fill(x-1,y,w+2,2,'#ffcc9544')
 let roof=rand()
 if(roof<.5){fill(x+4,y-5,w*.52,5,tone);fill(x+5,y-9,w*.18,4,tone)}
 if(roof<.26){fill(x+w*.48,y-h*.16,1,h*.16,tone);disc(x+w*.48,y-h*.16,1.2,'#ff9c81')}
 if(h>210 && w>23){
  fill(x+w*.16,y-12,w*.68,12,tone);fill(x+w*.33,y-20,w*.34,10,tone);fill(x+w*.5,y-56,1.1,40,tone);disc(x+w*.5,y-56,1.55,'#ffd897')
 }
 if(detail)for(let j=6;j<h-3;j+=6){
  if(rand()<.08){fill(x+1,y+j,w-2,2,'#fda78b33');continue}
  for(let k=3;k<w-3;k+=5)if(rand()<.54)fill(x+k,y+j,1.9,rand()*2+1,rand()<.12?'#ffdb88ca':'#ffd8bb33')
 }
}
function town(depth){
 return layer(3000,680,()=>{
  const colors=[['#c76c78','#e2957c'],['#8b5071','#ab6275'],['#543559','#774360'],['#372644','#522e4a']][depth]
  for(let i=0;i<3000;){
   let w=(12+rand()*33)*(1+depth*.15)
   let h=(.32+.68*rand())*(52+175*exp(-(((i-535)/260)**2))+270*exp(-(((i-1475)/218)**2))+95*exp(-(((i-1880)/220)**2)))*[1,.85,.62,.36][depth]
   block(i,shore-h,w,h+7,...colors,depth>0);i+=w-1
  }
  if(depth===1){
   for(let [x,h,w] of [[478,279,50],[557,233,35],[1450,326,59],[1404,225,31],[1530,291,32],[1640,202,40]])block(x,shore-h,w,h,...colors,true)
  }
  if(depth===3){
   for(let i=0;i<330;i++){let x=rand()*3000,y=shore-8-rand()*32;disc(x,y,1.2,'#ffd498');glow(x,y,6,'#ff8b5666')}
  }
 })
}
const cities=[0,1,2,3].map(town)
const bridge=layer(3000,690,()=>{
 const steel='#36213e'
 for(const x of [-620,290,1200,2110]){
  fill(x-9,377,18,296,steel);fill(x+15,386,12,270,steel)
  fill(x-13,408,43,7,steel);fill(x-13,480,43,5,steel)
  fill(x-22,616,64,43,steel);fill(x-17,370,14,9,steel);fill(x,370,14,9,steel);disc(x-10,369,2,'#ffc290')
  for(let i=0;i<=910;i+=13){
   let k=i/910,y=380+175*4*k*(1-k)
   line(x+i,y,x+i,584,'#54314acc',.97)
   if(i){let p=(i-13)/910;line(x+i-13,380+175*4*p*(1-p),x+i,y,steel,2.6);line(x+i,389+175*4*p*(1-p),x+i+13,y+9,steel,1.2)}
  }
 }
 fill(0,577,3000,8,steel);fill(0,594,3000,3,steel)
 for(let x=0;x<3000;x+=16){line(x,582,x+8,595,steel,1.9);line(x+8,595,x+16,582,steel,1.9)}
 for(let x=0;x<3000;x+=70){fill(x,561,1.5,16,steel);disc(x,560,1.3,'#fff7be');glow(x,560,8,'#ff8f5f99')}
})
const grain=layer(300,300,()=>{
 let d=c.createImageData(300,300)
 for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rand()*255;d.data[i+3]=18}
 c.putImageData(d,0,0)
})
const river=layer(2440,900,()=>{})
function drawBay(p,t,W){
 const screen=c;c=river.getContext('2d',{willReadFrequently:true})
 let drift=240*p, sunX=970-drift*.6, sunY=490-83*p
 c.drawImage(sky,-drift*.61,0)
 glow(sunX,sunY,260,'#ffb657bc');glow(sunX,sunY,147,'#ffe496df')
 disc(sunX,sunY,63,'#fffae2')
 for(let i=0;i<4;i++){
  c.globalAlpha=.86;c.drawImage(cities[i],-p*(120+130*i)-34,0)
 }
 c.globalAlpha=1
 c.drawImage(bridge,-p*720-58,0)
 for(let i=0;i<46;i++){let x=((i*86+t*39*(i%2?1:-1)+3900)%2800)-720*p;fill(x,574,6,2,i%2?'#ffe7ad':'#ff8461')}
 glow(sunX,sunY,400,'#ffa45054');glow(sunX,sunY,200,'#fff3a658')
 c=screen
 let shift=W/2-935-295*p,ya=-1-64*p
 c.save();c.translate(shift,ya)
 c.drawImage(river,0,0,2400,shore,0,0,2400,shore)
 fill(0,shore,2500,400,grad(shore,975,'#b66672','#704569','#392748'))
 c.globalAlpha=.67
 for(let j=0;j<350;j+=1.25){
  let d=(j/350)**.65,h=Math.min(639,639-j*.91+sin(j*1.8+t*2)*6*d)
  let dx=(sin(j*.42+t*.77)+sin(j*1.33+t*2)+cos(j*.21-t*.86))*(2+d*13)
  c.drawImage(river,0,h,2400,1,dx,shore+j,2400,1.4)
 }
 c.globalAlpha=1;fill(0,shore,2400,380,grad(shore,950,'#bd6a7621','#331c439c'))
 glow(sunX,728,149,'#ff965076')
 for(let i=0;i<1850;i++){
  let z=noise[i],j=332*z,x=noise[i+3000]*2350+5*sin(t*1.15+i*61)
  let v=z*.8+.15,b=noise[6000+i],a=sin(i*72+t*2.4)
  fill(x,shore+j,(3+54*b)*v,1.4*v,a>0?'#ffb28459':'#28143661')
  if(i<345){
   x=sunX+(noise[i+3000]-.5)*(84+295*z)+sin(i+t)*8
   c.globalAlpha=clamp((.28+.7*a)*(1-z*.64))
   fill(x,shore+j,5+b*30*v,1+v*2,'#ffeb9a')
  }
 }
 c.globalAlpha=1
 for(let i=0;i<11;i++){
  let x=510+noise[i+20]*330+t*(60+4*noise[i])-420*p,y=237+noise[40+i]*107+17*sin(t*.7+i)
  let wing=sin(t*(4.6+noise[i])+i*19),sz=.53+.58*noise[i+90]
  c.save();c.translate(x,y);c.scale(sz,sz);c.rotate(.12*sin(t+i))
  c.fillStyle='#371d3c';c.beginPath();c.moveTo(-3,0);c.quadraticCurveTo(-7,-5,-16,9*wing);c.quadraticCurveTo(-5,wing*6,0,3);c.quadraticCurveTo(5,wing*6,15,wing*11);c.quadraticCurveTo(6,-5,1,0);c.fill();c.restore()
 }
 c.restore()
}
const van=layer(446,221,()=>{
 const dark='#261a30',cream='#ffddae'
 fill(28,144,378,25,dark);fill(7,12,259,137,'#ffb384');fill(10,16,256,130,grad(16,149,'#ffcd9a','#ee9160','#c3564d'))
 fill(14,18,247,3,'#ffe9b7')
 for(let i=0;i<4;i++)fill(11,124+i*4,255,1.4,'#a74548')
 for(let i=0;i<23;i++){disc(17+i*10.5,26,1.1,'#ca6c50');disc(17+i*10.5,140,1.3,cream)}
 for(let x of [11,254])fill(x,16,4,131,'#994453')
 c.drawImage(crest,91,25,93,93)
 fill(10,146,255,5,'#823446')
 shape('M274 148V56Q274 36 298 36H342Q358 36 366 52L395 98L423 110Q431 114 431 130V160H277Z',grad(0,170,'#ffe6b0','#f6ae73','#bc4e4b'))
 shape('M284 91V55Q284 46 293 46H341Q351 46 357 59L373 91Z',dark)
 shape('M346 43Q355 43 361 56L386 95H376Z','#ffebbc')
 shape('M293 52H334L311 88H288Z','#613c52')
 fill(319,48,4,43,'#fbb77f');fill(284,102,14,3,dark)
 fill(279,97,110,1.5,'#ffcd9c');fill(279,131,133,2,'#f8aa79')
 for(let i=0;i<4;i++)fill(388+i*4,112,2,12,'#88384a')
 line(280,45,266,52,dark,3);line(380,86,393,78,dark,3);fill(392,69,6,15,dark)
 fill(276,39,70,3,cream);fill(408,151,30,10,dark);fill(4,153,34,11,dark)
 fill(420,123,10,13,'#fff2ad');glow(426,132,20,'#fff3b7dd')
 fill(7,133,7,12,'#ff5c33')
 for(let x of [78,362]){
  disc(x,164,39,dark);disc(x,164,33,'#1d1828');disc(x,164,22,'#604050');disc(x,164,17,'#d88967');disc(x,164,13,'#553047');disc(x,164,6,cream)
 }
})
function roadway(x,y,z,t,W,k){
 c.save();c.translate(x,y);c.scale(z,z)
 const asphalt='#1d1226'
 for(let j=-15;j<=42;j++){
  let u=j*108-2150*k
  fill(u,5,9,65,'#352139');fill(u-1,1,11,7,asphalt)
 }
 for(let u of [0,24,46])fill(-3000,u,6000,5,'#382138')
 fill(-3000,65,6000,550,asphalt);fill(-3000,64,6000,3,'#f9a378')
 for(let j=-9;j<28;j++)fill(j*224-2150*k,133,150,3,'#ffb38f42')
 c.restore()
 let vanX=W*mix(-.035,.53,smooth(-.04,.51,k))-410*z+195*z*smooth(0,.25,k)+W*.81*smooth(.53,.78,k)
 c.save();c.translate(vanX,y+66*z);c.scale(z,z)
 c.drawImage(van,0,-197,446,221)
 for(let x of [78,362]){
  for(let j=0;j<6;j++){let w=t*8.4+tau*j/6;disc(x+cos(w)*10,-33+sin(w)*10,1.6,'#feac75')}
 }
 c.restore()
}
function lamp(x,y,z){
 c.save();c.translate(x,y);c.scale(z,z)
 let m='#25192d'
 fill(-10,-9,20,230,m);fill(-14,-51,28,70,m)
 shape('M-7 0L-3 -403H4L8 0Z',m)
 line(2,-397,55,-434,m,3);line(1,-418,60,-434,m,4)
 fill(53,-437,71,5,m);shape('M100 -434Q143 -434 143 -424H87Z',m);fill(91,-423,48,4,'#ffeaa0');glow(112,-421,64,'#ff934674');c.restore()
}
const wall=layer(2140,1320,()=>{
 fill(0,0,2140,1320,grad(0,1190,'#7f393d','#482336','#27172b'))
 for(let j=0;j<111;j++)for(let i=0;i<61;i++){
  fill(36*i-18*(j%2),j*12,34.7,10.7,rand()>.46?'#f6906410':'#190b2033')
 }
 for(let i=0;i<16;i++){
  let x=i*148
  fill(x,0,15,1310,'#271528');fill(x,0,2,1310,'#f3976377')
 }
 for(let y of [0,29,56,1150,1170,1240]){
  fill(0,y,2140,18,'#29192e');fill(0,y,2140,3,'#fd987369')
 }
 for(let x of [30,1770]){
  for(let a=0;a<4;a++)for(let j=0;j<11;j++){
   fill(x+78*a,j*85+157,73,80,rand()>.4?'#583043':'#794048')
   fill(x+78*a,j*85+157,72,3,'#150e23');fill(x+78*a,j*85+157,3,80,'#150e23')
  }
 }
 for(let x of [440,1700]){
  fill(x-25,170,50,8,'#ffdd93');glow(x,170,125,'#ffa548a1')
 }
})
function hall(cx,cy,scale,t,u,W){
 c.save();c.translate(cx,cy);c.scale(scale,scale)
 c.drawImage(wall,-1070,-662)
 const steel='#271925',w=1270,h=756
 fill(-w/2-26,-h/2-29,w+52,h+72,steel)
 fill(-w/2-15,-h/2-19,w+30,h+38,'#b56348')
 fill(-w/2-10,-h/2-10,w+20,h+20,steel)
 c.save();c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip()
 const ratio=kitchen.width/kitchen.height
 // Place the kitchen behind the glazing. Movement drops away as the camera crosses the frame.
 const target=max(W/ratio,900),ht=min(h,target/scale),blend=smooth(.67,.82,u)
 const left=-ht*ratio/2+(W/scale-ht*ratio)*.21*blend
 // Reframe the near window to the actual CSS crop of the kitchen before the dissolve.
 const m=smooth(.66,.815,u)
 const destWidth=max(W,layout.height*ratio), destHeight=destWidth/ratio
 const iw=mix(ht*ratio,destWidth/scale,m),ih=mix(ht,destHeight/scale,m)
 const x=mix(left,((W-destWidth)*layout.x-cx)/scale,m)
 const y=mix(-ht/2,(layout.top+(layout.height-destHeight)*layout.y-cy)/scale,m)
 fill(-w/2,-h/2,w,h,'#221324')
 c.drawImage(kitchen,x,y,iw,ih)
 if(layout.top>1&&m>0)fill(-w/2,-h/2,w,h,grad(y,y+ih*.34,'#221324','#22132400'))
 fill(-w/2,-h/2,w,h,grad(-h/2,h/2,'#ffddad8d','#ec86425e','#43192a70'))
 for(let j=-4;j<=4;j++){
  let x=j*146-73
  fill(x,-h/2,8,h,steel);fill(x+8,-h/2,2,h,'#ffdb9eaa')
  fill(x+12,-h/2,6,h,'#ffe6ac2a')
 }
 for(let v of [-260,-125,126,263]){fill(-w/2,v,w,8,steel);fill(-w/2,v+8,w,1.8,'#fbbc87')}
 for(let x of [-505,-250,250,505]){
  line(x,-378,x,-225,steel,4);fill(x-16,-232,32,20,steel)
  c.save();c.translate(x,-212);shape('M-55 23L-19 -5H19L55 23Z',steel);fill(-47,23,94,6,'#ffeb98');glow(0,31,145,'#ff9b48a1');c.restore()
 }
 for(let i=0;i<270;i++){
  let x=noise[400+i]*1260-630,y=noise[i]*780-390+sin(t+i)*10
  disc(x,y,.43+noise[100+i]*1.15,'#fff1b742')
 }
 glow(292,-156,424,'#ffbd6955')
 c.restore()
 c.fillStyle='#ffd29f';c.font='42px Georgia';c.textAlign='center';c.letterSpacing='10px'
 c.fillText('BATCHTEMPO',0,-451)
 fill(-328,-466,90,2,'#ffb378');fill(236,-466,90,2,'#ffb378')
 c.restore()
}
let layout
const render=(p,time=11*p)=>{
 if(!layout||layout.w!==canvas.width||layout.h!==canvas.height){
  const el=document.querySelector('#journey .kitchen'),pos=getComputedStyle(el).backgroundPosition.split(' ')
  const scale=900/canvas.clientHeight
  layout={height:el.offsetHeight*scale,top:el.offsetTop*scale,x:parseFloat(pos[0])/100,y:parseFloat(pos[1])/100,w:canvas.width,h:canvas.height}
 }
 let w=canvas.width,h=canvas.height,W=min(1840,w/h*900),t=time
 c.resetTransform();c.clearRect(0,0,w,h);c.scale(w/W,h/900)
 let cruise=smooth(0,.82,p),approach=smooth(.29,.76,p),near=smooth(.55,1,p)
 if(p<.79){
  drawBay(cruise,t,W)
  let road=757+122*smooth(.52,.74,p)
  roadway(200,road,min(1,W/780),t,W,p)
  for(let i=0;i<6;i++)lamp(W*(.067+.89*i-2.93*cruise),road+122,1.13)
 }
 const q=smooth(.798,.958,p)
 if(p>.24&&p<.99){
  let scale=.49+.38*approach+.21*near+pow(near,3.65)*max(2.55,W/265)
  let cx=W/2+(W/2+730)*(1-approach)
  let cy=568-118*approach
  hall(cx,cy,scale,t,p,W)
  if(q>0){c.globalCompositeOperation='destination-out';fill(0,0,W,900,'rgba(0,0,0,'+q+')');c.globalCompositeOperation='source-over'}
 }
 if(p<.99){
  c.globalAlpha=1-q
  const v=c.createRadialGradient(W/2,460,W*.16,W/2,445,max(W*.65,625));v.addColorStop(0,'#1a081500');v.addColorStop(1,'#1a08155e')
  fill(0,0,W,900,v);fill(0,0,W,900,c.createPattern(grain,'repeat'));c.globalAlpha=1
 }
}
return render
}

const get=x=>document.querySelector(x)
const screen=get('#journey .screen'), run=get('#distance13'),canvas=get('#dawn13'),play=get('#play13'),again=get('#again13'),controls=get('#controls13'),bar=get('#controls13 i'),skip=get('#skip13')
const chapter=get('#journey .chapter'),track=get('#journey .track')
let render=null,active=false,frame=0,stamp=0,from=0,last=-1,failed=false
const camera=new Image(),crest=new Image(),skyImage=new Image()
crest.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBmaWxsPSJjdXJyZW50Q29sb3IiIGNvbG9yPSIjMzAxQTMyIiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkJhdGNoVGVtcG8iPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTggNjdDOC42IDQ1IDI1IDI3LjUgNDcuNiAyNlYyMS44QzQzLjIgMjEuMiA0MS4yIDE5LjMgNDEuMiAxN0M0MS4yIDEzLjkgNDUuNSAxMS4zIDUwIDExLjNTNTguOCAxMy45IDU4LjggMTdDNTguOCAxOS4zIDU2LjggMjEuMiA1Mi40IDIxLjhWMjZDNzUgMjcuNSA5MS40IDQ1IDkyIDY3SDg2Qzg1IDQ2IDY5LjYgMzAuNSA1MCAzMC41UzE1IDQ2IDE0IDY3WiIvPjxnIHRyYW5zZm9ybT0icm90YXRlKC05MCA1MCA2NikiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQ4LjggMzRINTEuMkw1MC44NSA0MEg0OS4xNVoiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoLTc1IDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDkuMiAzNEg1MC44VjM3LjdINDkuMloiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoLTYwIDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDkuMiAzNEg1MC44VjM3LjdINDkuMloiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoLTQ1IDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDguOCAzNEg1MS4yTDUwLjg1IDQwSDQ5LjE1WiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMzAgNTAgNjYpIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00OS4yIDM0SDUwLjhWMzcuN0g0OS4yWiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTUgNTAgNjYpIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00OS4yIDM0SDUwLjhWMzcuN0g0OS4yWiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgwIDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDguOCAzNEg1MS4yTDUwLjg1IDQwSDQ5LjE1WiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgxNSA1MCA2NikiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQ5LjIgMzRINTAuOFYzNy43SDQ5LjJaIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDMwIDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDkuMiAzNEg1MC44VjM3LjdINDkuMloiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoNDUgNTAgNjYpIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00OC44IDM0SDUxLjJMNTAuODUgNDBINDkuMTVaIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDYwIDUwIDY2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDkuMiAzNEg1MC44VjM3LjdINDkuMloiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoNzUgNTAgNjYpIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00OS4yIDM0SDUwLjhWMzcuN0g0OS4yWiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSg5MCA1MCA2NikiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQ4LjggMzRINTEuMkw1MC44NSA0MEg0OS4xNVoiLz48L2c+PGcgY2xhc3M9Im1pbnV0ZSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDcgNjFMNjkgNDVMNTMgNjZaIi8+PC9nPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMwIDUwTDUyIDYwTDQ4IDY2WiIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNjIuNiIgcj0iNC4yNSIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEgNzJIOTlDOTcgNzYgOTMgNzggODggNzhIMTJDNyA3OCAzIDc2IDEgNzJaTTE2IDgxSDg0TDc4IDg1SDIyWiIvPjwvc3ZnPg=='
camera.src=getComputedStyle(get('#journey .kitchen')).backgroundImage.slice(5,-2)
// Native playback keeps the camera on its original time base. User input
// hands the same normalized point on the path to the scroll-driven renderer.
const video=document.createElement('video')
video.id='dawnVideo'
video.muted=video.defaultMuted=video.playsInline=true
video.disablePictureInPicture=true
video.setAttribute('aria-hidden','true')
video.hidden=true
canvas.after(video)
const canPlay=video.canPlayType('video/mp4; codecs="avc1.640028"')
let native=false, loading=false, progress=0, origin=0, time=0, oldSize=0, oldY=0, previous='', timer, token=0
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
function queue(){if(!frame)frame=requestAnimationFrame(paint)}
function state(on){
 active=on
 play.textContent=on?'Ⅱ　Pause':'▶　Play film'
 play.setAttribute('aria-label',(on?'Pause':'Play')+' First Light')
}
function fallback(){
 if(loading||render||failed)return
 loading=true
 skyImage.src='/assets/daybreak.webp'
 Promise.all([camera.decode(),crest.decode(),skyImage.decode()]).then(()=>{
  render=firstLight(canvas,camera,crest,skyImage)
  canvas.classList.add('ready15')
  stamp=performance.now()
  queue()
 }).catch(()=>{failed=true;document.body.style.setProperty('--film','0px');queue();window.dispatchEvent(new Event('resize'))})
}
function stop(commit=true){
 if(!active)return
 token++
 clearTimeout(timer)
 state(false)
 video.pause()
 if(commit&&run.offsetHeight&&!document.body.classList.contains('inside8')){
  scrollTo({top:Math.round(progress*run.offsetHeight),behavior:'instant'})
 }
 queue()
}
function start(){
 if(!run.offsetHeight||document.body.classList.contains('inside8'))return
 const id=++token
 const narrow=screen.clientWidth/screen.clientHeight<.88
 const name=narrow?'morning-phone':'morning'
 state(true)
 origin=scrollY
 time=progress
 stamp=performance.now()
 function animate(){
  if(id!==token)return
  clearTimeout(timer)
  video.pause()
  native=false
  fallback()
  queue()
 }
 if(!canPlay||navigator.connection?.saveData){animate();return}
 native=true
 if(previous!==name){
  previous=name
  video.poster='/assets/'+name+'.jpg'
  video.src='/assets/'+name+'.mp4'
 }
 const target=progress*(narrow?13:15)
 if(Math.abs(video.currentTime-target)>.055)video.currentTime=target
 timer=setTimeout(animate,4500)
 video.play().then(()=>{if(id===token)clearTimeout(timer)}).catch(e=>{
  if(id!==token)return
  if(e.name==='NotAllowedError')stop()
  else animate()
 })
 queue()
}
video.addEventListener('ended',()=>{if(native&&active){progress=1;stop()}})
video.addEventListener('error',()=>{if(native){native=false;time=progress;stamp=performance.now();fallback();queue()}})
function show(p){
 const showing=p<1
 if(showing&&native&&document.body.classList.contains('film-active')&&!video.hidden){
  if(p>.79||video.style.opacity!=='1')video.style.opacity=String(1-ease((p-.798)/.16))
  if(p>.81||chapter.style.opacity!=='0')chapter.style.opacity=String(ease((p-.82)/.18))
  bar.style.transform='scaleX('+p+')'
  return
 }
 const focus=controls.contains(document.activeElement)
 document.body.classList.toggle('film-active',showing)
 canvas.hidden=controls.hidden=!showing
 chapter.inert=track.inert=showing
 again.hidden=showing||!run.offsetHeight||document.body.classList.contains('inside8')||scrollY>run.offsetHeight+64
 if(!showing){
  video.hidden=true
  chapter.style.removeProperty('opacity')
  last=-1
  if(focus&&!document.body.classList.contains('inside8'))get('#l2').focus({preventScroll:true})
  return
 }
 chapter.style.opacity=String(ease((p-.82)/.18))
 bar.style.transform='scaleX('+p+')'
 const hold=!native&&!render&&!!video.currentSrc&&!video.error
 video.hidden=!(native||hold)
 canvas.style.visibility=native||hold?'hidden':'visible'
 if(native){
  video.style.opacity=String(1-ease((p-.798)/.16))
  return
 }
 if(!render){fallback();return}
 const w=screen.clientWidth,h=screen.clientHeight
 const pixels=Math.min(devicePixelRatio,1.8,1920/w,1350/h)
 const width=Math.round(w*pixels),height=Math.round(h*pixels)
 if(width!==canvas.width||height!==canvas.height){canvas.width=width;canvas.height=height;last=-1}
 if(p!==last){render(p);last=p}
}
function paint(now){
 frame=0
 const size=run.offsetHeight
 if(!size||failed||document.body.classList.contains('inside8')){
  stop(false);show(1);oldSize=0;return
 }
 if(oldSize&&oldSize!==size&&oldY<=oldSize&&Math.abs(scrollY-oldY)<4){
  scrollTo({top:Math.round(size*oldY/oldSize),behavior:'instant'})
  origin=scrollY
 }
 if(active&&Math.abs(scrollY-origin)>3)stop(false)
 oldSize=size;oldY=scrollY
 if(active){
  if(native){
   if(video.readyState>=2&&video.duration&&!video.seeking)progress=clamp(video.currentTime/video.duration)
  }else if(render){
   time+=Math.max(0,Math.min(250,now-stamp))/(innerWidth<681?13000:15000)
   stamp=now;progress=clamp(time)
  }
  if(progress>=1)stop()
  else queue()
 }else{
  const next=clamp(scrollY/size)
  if(Math.abs(next-progress)>.001)native=false
  progress=next
 }
 show(progress)
}
function cancelPlayback(){stop()}
play.onclick=()=>active?stop():start()
again.onclick=()=>{
 scrollTo({top:0,behavior:'instant'});progress=0
 start();show(0);play.focus({preventScroll:true})
}
skip.onclick=()=>{
 stop(false);progress=1
 scrollTo({top:run.offsetHeight,behavior:'instant'})
 show(1);get('#l2').focus({preventScroll:true})
}
window.addEventListener('wheel',event=>{
 if(!active||event.ctrlKey||!event.deltaY)return
 if(!event.cancelable){stop();return}
 event.preventDefault()
 const step=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1
 stop(false)
 scrollTo({top:Math.max(0,run.offsetHeight*progress+step*event.deltaY),behavior:'instant'})
},{passive:false})
for(const e of ['keydown','pointerdown','touchstart'])window.addEventListener(e,event=>{
 if(event.target!==play||(e==='keydown'&&!['Enter',' '].includes(event.key)))cancelPlayback()
},{passive:true})
for(const e of ['resize','scroll','change8','pageshow'])window.addEventListener(e,queue,{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new ResizeObserver(queue).observe(run)
if(location.hash==='#home'){
 const home=()=>{if(location.hash==='#home')scrollTo({top:run.offsetHeight,behavior:'instant'})}
 home();window.addEventListener('load',home,{once:true})
}
if(!location.hash&&scrollY<3&&!document.hidden&&document.activeElement===document.body)start()
paint(performance.now())

})();