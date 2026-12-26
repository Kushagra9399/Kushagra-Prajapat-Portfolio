import { useEffect, useRef, useState } from 'react'

const words = ['intelligent systems.','agentic workflows.','async backends.','RAG pipelines.','private AI agents.']
export function Typer() {
  const [i,setI] = useState(0), [n,setN] = useState(0), [del,setDel] = useState(false)
  useEffect(() => {
    const w = words[i], full = !del && n === w.length, empty = del && n === 0
    const id = setTimeout(() => {
      if (full) setDel(true)
      else if (empty) { setDel(false); setI((i+1)%words.length) }
      else setN(n + (del ? -1 : 1))
    }, full ? 1000 : del ? 25 : 55)
    return () => clearTimeout(id)
  },[i,n,del])
  return <em className="typer" aria-label={words[0]}>{words[i].slice(0,n)}<i>|</i></em>
}

export function Backdrop() {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W, H, pts, raf, m = {x:-999,y:-999}
    const size = () => { W=c.width=innerWidth; H=c.height=innerHeight
      pts = Array.from({length:Math.min(110,W*H/13000)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5})) }
    const move = e => m = {x:e.clientX,y:e.clientY}
    const burst = () => pts.forEach(p => { const d=Math.hypot(p.x-m.x,p.y-m.y)||1; if(d<220){p.vx+=(p.x-m.x)/d*5;p.vy+=(p.y-m.y)/d*5} })
    const line = (a,b,max,rgb) => { const d=Math.hypot(a.x-b.x,a.y-b.y); if(d<max){x.strokeStyle=`rgba(${rgb},${(1-d/max)*.45})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()} }
    const draw = () => { x.clearRect(0,0,W,H)
      pts.forEach((p,i) => {
        p.x=(p.x+p.vx+W)%W; p.y=(p.y+p.vy+H)%H
        if(Math.hypot(p.vx,p.vy)>.8){p.vx*=.95;p.vy*=.95}
        const dark = document.documentElement.dataset.theme === 'dark'
        const particleRgb = dark ? '238,234,226' : '23,23,24'
        x.fillStyle=dark ? 'rgba(238,234,226,.62)' : 'rgba(23,23,24,.48)'; x.fillRect(p.x-1.5,p.y-1.5,3,3)
        for(let j=i+1;j<pts.length;j++) line(p,pts[j],145,particleRgb)
        line(p,m,210,'237,77,67') })
      if(!still) raf=requestAnimationFrame(draw) }
    size(); draw()
    addEventListener('resize',size); addEventListener('pointermove',move); addEventListener('pointerdown',burst)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize',size); removeEventListener('pointermove',move); removeEventListener('pointerdown',burst) }
  },[])
  return <canvas ref={ref} className="backdrop" aria-hidden="true"/>
}
