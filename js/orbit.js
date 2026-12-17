// A perspective scene in local coordinates. The transparent DOM controls sit
// over the same projections used to draw the glass, lights and links.
function createOrbit(host,buttons,motion){
 const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d')
 const tau=2*Math.PI, sin=Math.sin, cos=Math.cos, exp=Math.exp
 const lens=1050, centerX=300,centerY=250
 const points=buttons.map((_,i)=>({
  z:0,r:i?59:79,dx:0,dy:0,hot:0,lit:i?0:1,sx:300,sy:250,sr:i?59:79
 }))
 // Sample the reflected studio lights on a unit sphere once. A cached
 // material avoids a full pixel shading pass on each animation frame.
 function glass(high){
  const size=384,material=document.createElement('canvas')
  material.width=material.height=size
  const g=material.getContext('2d'),img=g.createImageData(size,size)
  const sq=x=>x*x
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const x=(i+.5)*2/size-1,y=(j+.5)*2/size-1
   const r=Math.hypot(x,y)
   if(r>=1)continue
   const z=Math.sqrt(1-r*r),rx=2*x*z,ry=2*y*z,rz=2*z*z-1
   const sky=Math.max(0,-.37*rx-.89*ry+.09*rz)
   const edge=1-z,a=Math.atan2(y,x)
   const key=Math.pow((1+cos(a+2.08))*.5,6)
   const bounce=Math.pow((1+cos(a-1.05))*.5,7)
   const side=Math.pow((1+cos(a+.32))*.5,20)
   const rim=(.22+.78*key+.55*bounce+.24*side)*Math.pow(edge,2.6)
   const spec=exp(-sq((ry+.82+rx*.32)/.095)-sq((rx+.34)/.47))*Math.max(0,.36-rz)
   const stripe=exp(-sq((r-.86-.048*sin(a*2))/.024))*key
   const arc=exp(-sq((r-.895-.032*cos(a*3))/.044))*bounce
   const glint=exp(-sq((r-.982)/.014))*(.14+key+bounce*.8+side*.43)
   const base=(high?27:12)+(high?81:53)*sky**2+(high?94:65)*bounce*r**4
   const v=base+165*rim+140*spec+68*stripe+88*arc+182*glint+30*side*r**5
   const k=4*(j*size+i)
   img.data[k]=v*.947
   img.data[k+1]=v*.983+1
   img.data[k+2]=v*1.03+4+high*3
   img.data[k+3]=Math.min(1,(1-r)*size/2)*255
  }
  g.putImageData(img,0,0)
  return material
 }
 const materials=[]
 const edges=points.slice(1).flatMap((_,i)=>[[0,i+1],[i+1,(i+1)%6+1]])
 const dust=Array.from({length:108},(_,i)=>[sin(i*131)*285,cos(i*67)*235,sin(i*11)*120])
 let time=0,stamp=0,frame=0,visible=false,width=0,scale=1
 let pitch=0,yaw=0,px=0,py=0,hover=false,focused=-1
 const aim=e=>{
  if(e.pointerType==='touch')return
  const rect=host.getBoundingClientRect()
  px=(e.clientX-rect.left)*600/rect.width
  py=(e.clientY-rect.top)*500/rect.height
  hover=true
 }
 host.addEventListener('pointermove',aim)
 let drag=null,spin=0,tilt=0,speed=0,flight=null,blockClick=false,resetting=false
 host.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:spin,startTilt:tilt,t:e.timeStamp,moved:false}
  speed=0
  blockClick=false
  resetting=false
 })
 host.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved){
   if(Math.hypot(dx,dy)<6)return
   host.setPointerCapture(e.pointerId)
   drag.moved=blockClick=true
   host.classList.add('dragging')
  }
  const next=drag.angle+dx*4.7/width
  speed=Math.max(-3,Math.min(3,(next-spin)*1000/Math.max(8,e.timeStamp-drag.t)))
  spin=next
  tilt=Math.max(-.55,Math.min(.55,drag.startTilt+dy*2.8/width))
  drag.t=e.timeStamp
  request()
 })
 function release(e){
  if(!drag||e.pointerId!==drag.id)return
  if(motion.matches||e.type==='pointercancel'||e.timeStamp-drag.t>80)speed=0
  host.classList.remove('dragging')
  drag=null
  request()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(type,release)
 host.addEventListener('click',e=>{
  if(blockClick&&e.detail){e.preventDefault();e.stopPropagation()}
  blockClick=false
 },true)
 host.addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  speed=0
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')spin+=e.key==='ArrowLeft'?-.25:.25
  else tilt=Math.max(-.55,Math.min(.55,tilt+(e.key==='ArrowDown'?.15:-.15)))
  request()
 })
 document.querySelector('#reset-orbit').onclick=()=>{
  speed=0
  spin=Math.atan2(sin(spin),cos(spin))
  resetting=true
  request()
 }

 host.addEventListener('pointerleave',()=>hover=false)
 buttons.forEach((btn,i)=>{
  btn.onfocus=()=>{focused=btn.matches(":focus-visible")?i:-1}
  btn.onblur=()=>{focused=-1}
 })
 function resize(){
  width=host.clientWidth
  if(!width)return
  scale=width/600
  const pixels=scale*Math.min(devicePixelRatio,2)
  canvas.width=Math.round(720*pixels)
  canvas.height=Math.round(600*pixels)
  ctx.setTransform(pixels,0,0,pixels,60*pixels,50*pixels)
  request()
 }
 function light(x,y,r,alpha){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,'rgba(221,234,255,'+alpha+')')
  gradient.addColorStop(1,'rgba(168,193,235,0)')
  ctx.fillStyle=gradient
  ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function dot(x,y,r,alpha){
  ctx.fillStyle='rgba(229,238,255,'+alpha+')'
  ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
 }
 function backdrop(){
  for(const [x,y,z] of dust){
   const u=x+yaw*z+sin(time*.14+z)*5,v=y+pitch*z+cos(time*.2+z)*6
   const falloff=1-(u/302)**2-(v/250)**2
   if(falloff>0)dot(centerX+u,centerY+v,1+.47*sin(z),falloff*(.46+.18*sin(time+z)))
  }
  for(let i=0;i<3;i++){
   const tilt=[-.46,.72,-.88][i]+.05*sin(time*.35+i)+yaw*.35
   const a=[306,266,240][i],b=[104,105,201][i]+pitch*64
   ctx.beginPath()
   ctx.ellipse(300,250,a,b,tilt,0,tau)
   ctx.strokeStyle='rgba(189,207,238,'+(i===2?.09:.15)+')'
   ctx.lineWidth=.8;ctx.stroke()
   const t=time*(.15+i*.03)+i*2
   const x=300+a*cos(t)*cos(tilt)-b*sin(t)*sin(tilt),y=250+a*cos(t)*sin(tilt)+b*sin(t)*cos(tilt)
   light(x,y,10,.29);dot(x,y,1.7,.9)
  }
 }
 function drawLink([i,j],n){
  const a=points[i],b=points[j],dx=b.sx-a.sx,dy=b.sy-a.sy
  const bend=n%2===0?.085:-.19
  const x=a.sx+dx*.5+dy*bend,y=a.sy+dy*.5-dx*bend
  const lit=i===0?.68+.32*b.hot:.06
  ctx.strokeStyle='rgba(196,211,237,'+(.18+.34*lit)+')'
  ctx.lineWidth=.8+.36*lit
  ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.quadraticCurveTo(x,y,b.sx,b.sy);ctx.stroke()
  if(lit<.04)return
  const t=(time*.145+n*.37)%1,s=1-t
  const u=s*s*a.sx+2*s*t*x+t*t*b.sx,v=s*s*a.sy+2*s*t*y+t*t*b.sy
  light(u,v,10,.45*lit);dot(u,v,1.8,lit)
 }
 function sphere(p){
  const {sx:x,sy:y,sr:r,lit,hot}=p
  const glow=lit*.8+hot*.55
  if(glow>.02){
   light(x,y,r*1.7,.31*glow)
   ctx.strokeStyle='rgba(209,227,255,'+(.43*lit+.26*hot)+')'
   ctx.lineWidth=1
   ctx.beginPath();ctx.arc(x,y,r+5+lit*2,0,tau);ctx.stroke()
  }
  ctx.drawImage(materials[0],x-r,y-r,2*r,2*r)
  if(glow>.01){
   ctx.globalAlpha=p.alpha*Math.min(1,glow*1.2)
   ctx.drawImage(materials[1],x-r,y-r,2*r,2*r)
   ctx.globalAlpha=p.alpha
  }
  const t=-2.21+yaw*1.4+sin(p.z+time*.42)*.15
  const u=x+r*.89*cos(t),v=y+r*.89*sin(t)
  light(u,v,r*.38,.42+glow*.24)
  light(u,v,r*.12,.69)
  if(hot>.02){
   light(x+r*p.dx*.55,y+r*(p.dy*.28-.65),r*.43,.47*hot)
  }
 }
 function draw(now){
  frame=0
  if(!visible||!width||document.hidden)return
  if(!materials.length)materials.push(glass(0),glass(1))
  const still=motion.matches
  const dt=still?0:Math.min(.045,(now-stamp)/1000)
  stamp=now;time+=dt
  const ease=still?1:1-exp(-dt*8)
  if(resetting){
   spin*=1-ease
   tilt*=1-ease
   if(Math.abs(spin)+Math.abs(tilt)<.001){spin=tilt=0;resetting=false}
  }else if(!drag){
   spin+=speed*dt
   speed*=exp(-dt*5.5)
  }
  const age=flight&&!still?(now-flight.start)/1000:1
  if(age>=.86)flight=null
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
  const travel=smooth(age/.56)
  const spread=smooth((age-.27)/.51)
  yaw+=((hover&&!still&&!drag?(px-300)*.00057:0)+sin(time*.41)*.062-yaw)*ease
  pitch+=((hover&&!still&&!drag?(py-250)*.00051:0)+sin(time*.31)*.046-pitch)*ease
  ctx.clearRect(-60,-50,720,600)
  backdrop()
  if(flight&&age<.38){
   const fade=1-smooth(age/.38)
   for(const old of flight.previous){
    const p={...old,sr:old.sr*(.83+.17*fade),alpha:fade}
    ctx.save()
    ctx.globalAlpha=fade
    sphere(p)
    ctx.fillStyle='#f5f5f7'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='500 '+(p.sr*.32)+'px system-ui'
    ctx.fillText(p.label,p.sx,p.sy,p.sr*1.62)
    ctx.restore()
   }
  }
  points.forEach((p,i)=>{
   const distance=Math.hypot(px-p.sx,py-p.sy)
   const hot=still||drag||flight?0:Math.max(focused===i?1:0,hover?exp(-((distance/(p.r*1.45))**2)):0)
   const reach=Math.max(distance,p.r)
   p.dx+=((px-p.sx)/reach-p.dx)*ease
   p.dy+=((py-p.sy)/reach-p.dy)*ease
   p.hot+=(hot-p.hot)*ease
   // Rotate an inclined ring in 3D. Depth changes apparent size while
   // a fixed center keeps the active term legible at every orientation.
   const a=3.61+(i-1)*tau/6+spin+sin(time*.38+i)*.036
   const x=219*cos(a),y=181*sin(a),z=sin(2*a+time*.32)*38
   const u=x*cos(yaw)+z*sin(yaw),w=z*cos(yaw)-x*sin(yaw)
   const angle=pitch+tilt
   const v=y*cos(angle)+w*sin(angle)
   p.z=p.depth=i?w*cos(angle)-y*sin(angle):210
   const zoom=i?lens/(lens-p.depth):1
   const spacing=Math.max(1,152/Math.max(1,Math.hypot(u,v)*zoom))
   
   p.sx=centerX+(i?u*zoom*spacing:0)
   p.sy=centerY+(i?v*zoom*spacing:0)
   p.sr=p.r*zoom*(1+p.hot*.11+p.lit*.06)
   if(i)p.sr=Math.min(p.sr,Math.hypot(p.sx-centerX,p.sy-centerY)-93,245-Math.abs(p.sy-centerY))
   p.alpha=1
   if(flight){
    if(i===0){
     const t=1-travel
     p.sx+=(flight.x-centerX)*t
     p.sy+=(flight.y-centerY)*t
     p.sr+=(flight.r-p.sr)*t
     p.alpha=flight.fromRing?1:.38+.62*travel
    }else{
     const out=smooth((age-.23-i*.018)/.48)
     p.sx=centerX+(p.sx-centerX)*(.44+.56*out)
     p.sy=centerY+(p.sy-centerY)*(.44+.56*out)
     p.sr*=.4+.6*out
     p.alpha=out
    }
   }
   const btn=buttons[i]
   btn.style.opacity=p.alpha
   btn.style.pointerEvents=p.alpha<.6?'none':''
   btn.style.zIndex=i?1:2
   btn.style.transform='translate3d('+p.sx*scale+'px,'+p.sy*scale+'px,0) translate(-50%,-50%) scale('+p.sr/p.r+')'
  })
  ctx.globalAlpha=spread
  if(spread)edges.forEach(drawLink)
  ctx.globalAlpha=1
  points.slice().sort((a,b)=>a.depth-b.depth).forEach(p=>{
   if(p.alpha<=0)return
   ctx.save()
   ctx.globalAlpha=p.alpha
   sphere(p)
   ctx.restore()
  })
  if(!still)request()
 }
 function request(){
  if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)
 }
 buttons.forEach((b,i)=>b.style.width=(points[i].r/3)+'%')
 new ResizeObserver(resize).observe(host)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(host)
 document.addEventListener('visibilitychange',request)
 motion.addEventListener('change',request)
 resize()
 return {center(index){
  const start=points[Math.max(0,index)]
  speed=0
  const previous=points.map((p,i)=>({...p,label:buttons[i].textContent})).filter((p,i)=>i!==index&&p.alpha>.6)
  flight={previous,start:performance.now(),x:start.sx,y:start.sy,r:start.sr,fromRing:index>0}
  request()
 }}
}
