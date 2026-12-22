const $ = s => document.querySelector(s)
$('#year').textContent = new Date().getFullYear()
function menu(open) {
  $('#links').classList.toggle('open', open)
  $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick = () => menu(!$('#links').classList.contains('open'))
$('#links').onclick = () => menu(false)
document.addEventListener('keydown', e=>{if(e.key==='Escape')menu(false)})
function highlight(){
  const links = [...document.querySelectorAll('nav a')]
  let current = links.filter(a=>$(a.hash).getBoundingClientRect().top < 145).pop()
  if (innerHeight + scrollY >= document.documentElement.scrollHeight-2) current = links[links.length-1]
  links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',highlight)
highlight()

const groups = {
  Frontend:['HTML5','CSS3','JavaScript','React','Redux'],
  Programming:['Java','Python'],
  Backend:['JSP','Java Servlets'],
  Database:['MySQL','SQL'],
  Design:['Figma','Balsamiq'],
  Tools:['Git','GitHub','VS Code','Power BI']
}
const projects = [
 ['Web','bookstore','Bookstore','React · Redux · JavaScript','I built a bookstore with reusable React components. I passed data between components using props and used Redux to manage shared state.'],
 ['Web','shoe-ecommerce','Shoe e-commerce website','HTML · CSS · JavaScript','I designed and built the storefront, including product listings, navigation and a checkout layout. I focused on keeping the products easy to browse across screen sizes.'],
 ['Web','handiverse','Handiverse','Java · JSP · Servlets · MySQL','Our team built a marketplace for handmade products. I connected the application to MySQL and manually tested registration, sign-in, the shopping cart and the admin dashboard.'],
 ['Desktop','art-gallery','Art gallery management','Java · OOP','I used object-oriented Java to build a desktop application for tracking artwork inventory and recording sales.'],
 ['IoT','smart-marble-maze','Smart marble maze','IoT · Sensors','I integrated sensors and hardware to make an interactive marble maze game. This project gave me practice connecting physical inputs to game behavior.'],
 ['Web','portfolio','Personal portfolio','HTML · CSS · JavaScript','I used Antigravity and ChatGPT to help build and redesign this portfolio. It includes a canvas star field, project filters and keyboard-accessible dialogs.']
]
function gallery(id,items,render) {
  const filters = $(id+' .filters'), grid = $(id+' .grid')
  for(const category of ['All',...new Set(items.map(x=>x[0]))]){
    const button = document.createElement('button')
    button.textContent=category
    button.onclick=()=>{
      for(const b of filters.children)b.setAttribute('aria-pressed',b===button)
      grid.innerHTML=items.filter(x=>category==='All'||x[0]===category).map(render).join('')
    }
    filters.append(button)
  }
  filters.firstChild.click()
}
gallery('#tools',Object.entries(groups).flatMap(([g,names])=>names.map(name=>[g,name])),
  ([g,name])=>`<article><b>${name}</b><span>${g}</span></article>`)
function detail([group,file,name,stack,body],full=false){
  return `<img src="assets/projects/${file}.svg" alt="" loading="lazy"><h3 ${full?'id="title"':''}>${name}</h3><div class="tag">${stack}</div>`+
  (full?`<p>${body}</p>`:`<button data-file="${file}" aria-label="View details for ${name}">View details　<svg aria-hidden="true" style="transform:rotate(0deg);vertical-align:middle" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13L13 3M3 3H13V13"/></svg></button>`)
}
gallery('#portfolio',projects,x=>'<article>'+detail(x)+'</article>')
const modal = $('dialog')
$('#portfolio .grid').onclick=e=>{
  const project=projects.find(x=>x[1]===e.target.dataset.file)
  if(!project)return
  $('dialog div').innerHTML=detail(project,true)
  modal.showModal()
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}

// Paint a tilted band of fine amethyst dust around the monogram once.
const dust=$('#dust').getContext('2d')
dust.translate(575,575)
dust.rotate(-.55)
for(let i=0;i<16000;i++){
  const t=Math.random()*2*Math.PI
  const scatter=(Math.random()+Math.random()+Math.random()-1.5)
  const radius=420+scatter*(i%3?51:151)
  const x=Math.cos(t)*radius, y=Math.sin(t)*radius*.83
  const size=Math.random()**5*3+.7
  dust.fillStyle=i%5?'#b66bff':'#fff4ff'
  dust.globalAlpha=Math.random()*.88
  dust.fillRect(x,y,size,size)
}
const sky=$('#sky'),ctx=sky.getContext('2d')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let stars=[],timer
function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight)
  const t=performance.now()/950
  for(const [x,y,r,phase] of stars){
    ctx.globalAlpha=.48+.39*Math.sin(t+phase)
    ctx.fillStyle='#e2b6ff'
    ctx.fillRect(x,y,r,r)
    if(r>1.9){
      ctx.fillRect(x-3,y+.5,8,1)
      ctx.fillRect(x+.5,y-3,1,8)
    }
  }
}
function resize(){
  const scale=Math.min(devicePixelRatio,2)
  sky.width=innerWidth*scale
  sky.height=innerHeight*scale
  sky.style.width=innerWidth+'px'
  sky.style.height=innerHeight+'px'
  ctx.scale(scale,scale)
  stars=Array.from({length:innerWidth*innerHeight/3800},()=>[Math.random()*innerWidth,Math.random()*innerHeight,.65+Math.random()**3*1.4,Math.random()*6.28])
  draw()
}
function motion(){
  clearInterval(timer)
  if(!paused&&!document.hidden)timer=setInterval(draw,65)
  document.body.classList.toggle('paused',paused)
  $('#motion').textContent=paused?'Play sparkle':'Pause sparkle'
}
$('#motion').onclick=()=>{paused=!paused;motion()}
addEventListener('resize',resize)
document.addEventListener('visibilitychange',motion)
resize()
motion()
