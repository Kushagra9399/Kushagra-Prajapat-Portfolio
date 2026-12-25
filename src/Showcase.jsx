import { useEffect, useRef, useState } from 'react'

const gh = 'https://github.com/Kushagra9399/'
// Screenshots: put files in public/shots/ and list them, e.g. shots:['/shots/privacy-1.png']
const projects = [
  {title:'Privacy Browser Agent', cmd:'privacy_browser_agent', repo:'Privacy_Browser_Extension', loom:'268cd25625d74013b2b40e47ff574d6f', shots:[], desc:'Redacts sensitive data in the browser before a model reasons about the page.', tags:['ONNX','WebGPU','FastAPI','Groq']},
  {title:'Agentic E-Commerce', cmd:'agentic_commerce', repo:'Agentic-E-Commerce', loom:'397ee33c79954703b086c1ae7baabe4c', shots:[], desc:'A tool-calling shopping agent with buyer approval before any order.', tags:['Groq','SerpAPI','FastAPI','Razorpay']},
  {title:'MindGrade AI', cmd:'mindgrade_ai', repo:'MindGrade_AI', loom:'0693c3db557e4d08aa45797d07b08ed2', shots:[], desc:'AI evaluation with bounded workers, retries and model fallback.', tags:['Gemini','AWS Bedrock','FastAPI','React']},
  {title:'Court Judgement Retrieval', cmd:'court_judgement', repo:'Court_Judgement', shots:[], desc:'Retrieval over case PDFs with chunked embeddings and a verification screen.', tags:['RAG','ChromaDB','Embeddings','FastAPI']},
]

function Card({p, live}) {
  const cmd = `run ${p.cmd}`, end = cmd.length + 24
  const [t,setT] = useState(0)
  useEffect(() => {
    if (!live) { setT(0); return }
    const id = setInterval(() => setT(v => Math.min(v+1,end)), 45)
    return () => clearInterval(id)
  },[live,end])
  const ready = t >= end
  return <article className="card">
    <div className="term"><small>kushagra@portfolio $</small> {cmd.slice(0,t)}
      {['system initialized','pipeline connected','ready for inference'].map((l,i)=> t >= cmd.length+(i+1)*8 && <div key={l}><b>✓</b> {l}</div>)}</div>
    <div className="screen">
      {!ready ? <span>booting…</span> : p.loom
        ? <iframe src={`https://www.loom.com/embed/${p.loom}`} title={`${p.title} demo`} allow="fullscreen" allowFullScreen/>
        : <span>Demo video coming soon</span>}
    </div>
    <h3>{p.title}</h3><p>{p.desc}</p>
    <div className="tags">{p.tags.map(x=><span key={x}>{x}</span>)}</div>
    {p.shots.length > 0 && <div className="shots">{p.shots.map(s=><a key={s} href={s} target="_blank" rel="noreferrer"><img src={s} alt={`${p.title} screenshot`} loading="lazy"/></a>)}</div>}
    <p className="links"><a href={gh+p.repo} target="_blank" rel="noreferrer">View source ↗</a>{p.loom && <a href={`https://www.loom.com/share/${p.loom}`} target="_blank" rel="noreferrer">Watch on Loom ↗</a>}</p>
  </article>
}

export default function Showcase() {
  const ref = useRef(), [a,setA] = useState(0)
  useEffect(() => {
    const on = () => {
      const cards = [...ref.current.querySelectorAll('.card')], mid = innerHeight/2
      const dist = el => { const r = el.getBoundingClientRect(); return Math.abs((r.top+r.bottom)/2 - mid) }
      setA(cards.reduce((best,c,i)=> dist(c) < dist(cards[best]) ? i : best, 0))
    }
    on(); addEventListener('scroll',on,{passive:true})
    return () => removeEventListener('scroll',on)
  },[])
  return <div className="show" ref={ref}>
    <ol className="rail">{projects.map((p,i)=><li key={p.cmd}><button className={a===i?'on':''} onClick={()=>ref.current.querySelectorAll('.card')[i].scrollIntoView({block:'center'})}>0{i+1} {p.title}</button></li>)}</ol>
    <div>{projects.map((p,i)=><div key={p.cmd} className={a===i?'slot on':'slot'}><Card p={p} live={a===i}/></div>)}</div>
  </div>
}
