const $=s=>document.querySelector(s)
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
$('#menu').onclick=()=>$('nav').classList.toggle('show')
$('nav').onclick=()=>$('nav').classList.remove('show')
$('aside div').textContent=' ⬡  Fewer mistakes   ⬡  Less busywork   ⬡  Faster iterations  '.repeat(8)
const canvas=$('canvas'),ctx=canvas.getContext('2d')
function grid(x=.85,y=.52){
 const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight
 ctx.strokeStyle='#3331'
 for(const n of [x,.23,.37,.63,.77])ctx.strokeRect(w*n,0,.2,h)
 for(const n of [y,.2,.8])ctx.strokeRect(0,h*n,w,.2)
 ctx.fillStyle='#ed3909';ctx.fillText('+',x*w-3,y*h+3)
 ctx.fillStyle='#777';ctx.fillText('X:'+Math.round(w*x)+'PX',w*x+5,h*y+15)
}
grid();window.onresize=()=>grid()
if(motion)$('.stage').onpointermove=e=>{const b=canvas.getBoundingClientRect();grid((e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height)}
document.querySelectorAll('.pin').forEach((p,i)=>{
 function toggle(){p.setAttribute('aria-expanded',p.classList.toggle('open'))}
 p.onclick=()=>{clearTimeout(timer);toggle()}
 const timer=setTimeout(toggle,motion?1300+i*900:0)
})
const cards=['Every change is on you','AI help sits outside your model','Nothing watches for problems','Small tasks pile up into lost days']
cards.forEach((label,i)=>{
 $('#cards').insertAdjacentHTML('beforeend',`<div><small>0${i+1} / ${['MANUAL','FRAGMENTED','BLIND','SLOW'][i]}</small><svg viewBox="-80 -80 160 160" stroke-width=".45">${Array.from({length:i+2},(_,j)=>`<path transform="translate(0 ${(j-i/2)*11}) rotate(${i*15})" d="M-47 0 0-26 47 0 0 26Z M-47 0V15L0 41 47 15V0M0 26V41"/>`).join('')}</svg><h3>${label}</h3></div>`)
})
const views=['Every project in one place','Real-time checks with code references','A clear record of every change','One view for the whole team','Your standards in every model']
;['One view','Full guide','History','Team view','Firm standards'].forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent='[0'+(i+1)+'] '+name
 $('#tabs').append(b)
 b.onclick=()=>{
  $('#tabs .active')?.classList.remove('active');b.classList.add('active')
  $('article h3').textContent=views[i]
  $('.plan').style.setProperty('--y',10+i*17+'%')
  if(motion&&window.gsap)gsap.fromTo('article h3',{opacity:0,y:12},{opacity:1,y:0})
 }
})
$('#tabs button').click()
if(motion&&window.gsap){
 gsap.from('.house',{clipPath:'inset(0 100% 0 0)',duration:1.1})
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){gsap.from(e.target.querySelectorAll('path'),{strokeDasharray:400,strokeDashoffset:400,duration:1.5,stagger:.1});observer.unobserve(e.target)}
 }))
 document.querySelectorAll('#cards svg').forEach(s=>observer.observe(s))
}
