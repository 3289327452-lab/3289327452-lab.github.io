const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const lang=$('#lang'), graph=$('#graph')
let en=false, active=35
const roots=[35,1,42]
// IDs follow the original study notes. Each concept has its own six neighbors.
const links=[null,
 [2,17,22,26,16,7],[17,22,26,30,1,4],[1,14,15,10,4,2],
 [9,11,12,3,16,1],[6,16,7,14,1,13],[5,7,13,8,12,1],
 [5,16,13,4,9,18],[10,6,14,17,19,1],[4,11,12,7,16,2],
 [8,3,13,4,1,17],[12,4,9,16,7,6],[11,4,9,6,10,7],
 [20,7,6,10,5,1],[15,3,16,19,6,5],[14,16,40,3,33,35],
 [5,7,14,15,11,4],[2,19,18,21,20,25],[17,19,21,25,27,7],
 [17,18,21,14,33,20],[13,17,19,21,25,22],[17,18,19,20,7,2],
 [23,24,25,17,2,26],[24,22,17,19,8,10],[22,23,20,25,19,17],
 [18,17,22,24,30,20],[27,28,29,30,18,2],[26,18,28,29,31,17],
 [26,27,29,30,31,35],[28,30,33,31,26,35],[33,29,28,35,17,25],
 [32,34,35,36,29,30],[31,40,34,35,36,39],[30,29,15,19,31,35],
 [31,32,35,36,39,49],[31,40,32,34,39,36],[35,37,38,39,34,42],
 [36,38,39,32,35,34],[37,36,39,34,55,32],[34,36,37,38,32,55],
 [15,35,32,31,33,39],[42,46,50,45,52,43],[41,50,48,49,47,55],
 [42,49,50,51,48,41],[45,52,53,47,41,42],[41,44,46,47,50,55],
 [41,45,50,54,52,53],[41,44,52,53,55,45],[42,43,49,50,51,41],
 [42,48,43,41,34,52],[41,51,43,54,53,48],[50,41,48,43,53,54],
 [47,41,44,53,54,46],[54,52,50,55,41,47],[53,50,46,51,52,41],
 [53,47,39,42,38,50]
]
const shortEN='ML|DL|Labels|Fit|Model|Linear|Grad|Expand|Stop|Reduce|Penalty|Norm|Scale|Logit|Softmax|Loss|NN|Gradient|ReLU|BN|Init|CNN|Kernel|Conv|Skip|RNN|LSTM|Codec|Attn|Transformer|Context|Prompt|FFN|RAG|LLM|Agent|Tasks|Review|Check|Temp|Node.js|JS|Lib|JDK|LTS|nvm|Docker|Vue|Axios|npm|pnpm|Env|CWD|Global|Git'.split('|')
const nameOf=id=>en?shortEN[id-1]:knowledge[id-1][0]
const trail=[35]
let at=0,ids=[35,...links[35]]
const nodes=ids.map((_,i)=>{
 const btn=document.createElement('button')
 btn.className='node'
 btn.setAttribute('aria-controls','concept related')
 btn.onclick=()=>{if(i){visit(ids[i]);nodes[0].focus({preventScroll:true})}}
 graph.append(btn)
 return btn
})
const orbit=createOrbit(graph,nodes,motion)
function animate(el){
 if(!motion.matches)el.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
}
function visit(id,record=true,transition=true){
 const source=ids.indexOf(id)
 if(record&&id!==active){
  trail.splice(at+1)
  trail.push(id)
  at++
 }
 const changed=id!==active
 if(changed&&transition)orbit.center(source)
 active=id
 ids=[id,...links[id]]
 const topic=id>=31&&id<=40?0:id<31?1:2
 markTopic(topic)
 nodes.forEach((btn,i)=>{
  const term=knowledge[ids[i]-1],word=nameOf(ids[i])
  btn.textContent=word
  btn.style.setProperty('--length',Math.max(3.8,Array.from(word).reduce((s,c)=>s+(c.charCodeAt(0)>255?1:.56),0)))
  btn.setAttribute('aria-label',word+' '+term[en?2:1])
  btn.setAttribute('aria-pressed',i===0)
  btn.tabIndex=i===0?-1:0
  btn.dataset.id=ids[i]
 })
 const [word,title,name,desc,english]=knowledge[id-1]
 $('#concept h3').textContent=en?name:(/^[a-z]/i.test(word)&&!title.startsWith(word)?word+' · ':'')+title
 $('#concept p').textContent=en?english:desc
 $('#count').textContent=String(id).padStart(2,'0')+' / 55'
 $('.prev').disabled=at===0
 $('.next').disabled=at===trail.length-1
 const chips=$('#chips')
 chips.replaceChildren()
 const label=document.createElement('span')
 label.textContent=en?'Related':'相关'
 chips.append(label)
 for(const neighbor of links[id].slice(0,3)){
  const chip=document.createElement('button')
  chip.textContent=nameOf(neighbor)
  chip.onclick=()=>{visit(neighbor);nodes[0].focus({preventScroll:true})}
  chips.append(chip)
 }
 animate(chips)
 animate($('#concept'))
}
$('.prev').onclick=()=>{if(at>0)visit(trail[--at],false)}
$('.next').onclick=()=>{if(at+1<trail.length)visit(trail[++at],false)}
const markTopic=group('#topics',i=>visit(roots[i]))
all('[data-key]').forEach(a=>a.onclick=()=>visit(a.dataset.key==='上下文'?31:39))
const dialog=$('dialog'),query=$('#query')
function listTerms(){
 const q=query.value.trim().toLowerCase()
 const results=$('#results')
 results.replaceChildren()
 knowledge.forEach(([word,zh,name,desc,english],i)=>{
  if(![word,zh,name,desc,english].join(' ').toLowerCase().includes(q))return
  const row=document.createElement('details')
  const title=document.createElement('summary'),para=document.createElement('p')
  const prefix=/^[a-z]/i.test(word)&&!zh.startsWith(word)?word+' · ':''
  title.textContent=String(i+1).padStart(2,'0')+'　'+(en?name:prefix+zh)
  para.textContent=en?english:desc
  const jump=document.createElement('button')
  jump.className='map-jump'
  jump.textContent=en?'Explore on map ↗':'在地图中探索 ↗'
  jump.onclick=()=>{
   dialog.close()
   visit(i+1)
   $('#notes').scrollIntoView({block:'start'})
   nodes[0].focus({preventScroll:true})
  }
  row.append(title,para,jump)
  results.append(row)
 })
 if(!results.children.length)results.textContent=en?'No matches. Try another term.':'没找到，换个关键词试试。'
 dialog.scrollTop=0
}
$('#browse').onclick=()=>{
 query.value=''
 listTerms()
 dialog.showModal()
 query.focus()
}
query.oninput=listTerms
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
}

for(let i=0;i<66;i++){
 const bar=document.createElement('i')
 const amp=.12+.88*Math.sin(i*.135)**2
 bar.style.cssText='--delay:-'+(i*.13)+'s;height:'+(6+94*amp*(.45+.55*Math.sin(i*2)**2))+'%'
 $('#wave').append(bar)
}
function group(selector,fn){
 const buttons=all(selector+' button')
 const set=i=>buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 buttons.forEach((b,n)=>b.onclick=()=>{set(n);fn(n)})
 return set
}
group('#versions',i=>{
 $('.answer strong').textContent=i===1?'¥550':'¥500'
 animate($('.answer strong'))
})
function player(section,control){
 const videos=all(section+' video'),button=$(control)
 let index=0,visible=false,stopped=motion.matches
 const current=()=>videos[index]
 function label(){
  const paused=current().paused
  button.className=(control==='#play'?'':'round ')+(paused?'paused':'playing')
  button.setAttribute('aria-label',paused?(en?'Play':'播放'):(en?'Pause':'暂停'))
 }
 function update(){
  if(visible&&!stopped)current().play().catch(label)
  else current().pause()
  label()
 }
 function switchTo(n){
  if(n===index)return
  const previous=current()
  previous.pause()
  index=n
  current().currentTime=0
  videos[1].style.opacity=index
  all('figcaption p').forEach((el,i)=>el.hidden=i!==index)
  mark(index)
  update()
 }
 const mark=videos.length>1?group('#shots',switchTo):null
 button.onclick=()=>{stopped=!current().paused;update()}
 videos.forEach(v=>{
  v.muted=true
  v.onplay=v.onpause=label
  v.onended=()=>{
   if(mark)switchTo(1-index)
   else {v.currentTime=0;update()}
  }
  if(!mark)v.ontimeupdate=()=>{
   $('.progress').style.strokeDashoffset=1-v.currentTime/v.duration
   v.style.opacity=v.currentTime>v.duration-1.1?0:1
  }
 })
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(mark&&visible)videos.forEach(v=>v.preload='auto');update()},{threshold:0}).observe($(section))
 motion.addEventListener('change',()=>{stopped=motion.matches;update()})
 return label
}
const heroLabel=player('#top','#play'), projectLabel=player('.screen','#cinema')
function translate(value){
 en=value
 document.documentElement.lang=en?'en':'zh-CN'
 document.title=en?'Hmainq · AI & Game Development':'Hmainq · AI 应用与游戏开发'
 all('[data-en]').forEach(el=>{
  el.dataset.zh??=el.innerHTML
  if(en)el.textContent=el.dataset.en
  else el.innerHTML=el.dataset.zh
 })
 lang.textContent=en?'中':'EN'
 $('.prev').ariaLabel=en?'Back':'后退'
 $('.next').ariaLabel=en?'Forward':'前进'
 query.placeholder=en?'Search terms or examples':'搜索概念或关键词'
 query.ariaLabel=query.placeholder
 $('#close').ariaLabel=en?'Close':'关闭'
 visit(active,false,false)
 heroLabel()
 projectLabel()
}
let saved
try{saved=localStorage.getItem('portfolio-lang')}catch{}
translate(saved==='en')
lang.onclick=()=>{translate(!en);try{localStorage.setItem('portfolio-lang',en?'en':'zh')}catch{}}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}
}),{threshold:.08})
all('.wrap,article').forEach(e=>observer.observe(e))
