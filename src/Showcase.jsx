import { useEffect, useRef, useState } from 'react'

const gh = 'https://github.com/Kushagra9399/'
// Screenshots: put files in public/shots/ and list them, e.g. shots:['/shots/privacy-1.png']
const projects = [
  {
    title:'Privacy Browser Agent', 
    inspect:'inspect privacy-agent',
    terminal:[
      'PRIVACY     Local PII redaction',
      'AGENT       Autonomous task execution',
      'FLOW        Observe → Reason → Act → Verify',
      'SAFETY      Pre-action + output validation',
      'RECOVERY    Retry + loop protection',
    ],
    cmd:'privacy_browser_agent', 
    repo:'Privacy_Browser_Extension', 
    loom:'268cd25625d74013b2b40e47ff574d6f', 
    shots:[], 
    desc:'An autonomous browser agent that executes multi-step tasks using an Observe–Reason–Act–Verify workflow. A local browser-side PII model redacts sensitive data before it reaches the LLM, while action validation, output verification, retries, and loop safeguards ensure reliable execution.', 
    tags:['JavaScript','Python','Chrome Extension','FastAPI','Pydantic','Groq','ONNX Runtime Web','WebGPU/WASM','NER','YuNet'], 
  },
  {
    title:'MindGrade AI', 
    inspect:'inspect mindgrade',
    terminal:[
      'EVALUATION  Step-wise reasoning analysis',
      'INSIGHTS    Misconception detection',
      'FEEDBACK    Personalised learning roadmap',
      'MOCKS       Parallel generation + evaluation',
      'AUTOMATION  Email + Google Tasks',
    ],
    cmd:'mindgrade_ai', 
    repo:'MindGrade_AI', 
    loom:'0693c3db557e4d08aa45797d07b08ed2', 
    shots:[], 
    desc:'A reasoning-based assessment platform that evaluates each solution step, identifies misconceptions, and generates personalised feedback, learning resources, and improvement roadmaps. Includes image/text submissions, multi-agent competitive-exam mocks, email automation, and Google Tasks integration.', 
    tags:['React','TypeScript','Express','Gemini','Python','FastAPI','PostgreSQL','Alembic','JWT','AWS Bedrock', 'AWS Amplify','pytest'], 
  },
  {
    title:'Agentic E-Commerce', 
    inspect:'inspect agentic-commerce',
    terminal:[
      'TOOLS       Search · Cart · Order · Payment',
      'WORKFLOW    Human-in-the-loop checkout',
      'SAFETY      Order approval checkpoints',
      'CONCURRENCY Lock-based race prevention',
      'PERFORMANCE Caching + prompt optimisation',
    ],
    cmd:'agentic_commerce', 
    repo:'Agentic-E-Commerce', 
    loom:'397ee33c79954703b086c1ae7baabe4c', 
    shots:[], 
    desc:'A natural-language shopping agent with tool-driven product discovery, cart management, and checkout. Human approval protects order and payment workflows, while caching, prompt optimisation, and lock-based concurrency control improve performance and transaction reliability.', 
    tags:['Python','FastAPI','React','PostgreSQL','Groq','Tool calling','SerpAPI','Razorpay','Webhooks'], 
  },
]

function Card({p, live}) {
  const prompt = `$ ${p.inspect}`
  const output = p.terminal.join('\n')
  const end = prompt.length + 1 + output.length
  const [t,setT] = useState(0)

  useEffect(() => {
    if (!live) { setT(0); return }
    setT(0)
    const id = setInterval(() => setT(v => Math.min(v+1,end)), 24)
    return () => clearInterval(id)
  },[live,end,p.inspect,p.terminal])

  const promptLength = prompt.length
  const promptVisible = t <= promptLength ? prompt.slice(0,t) : prompt
  const outputVisible = t > promptLength ? output.slice(0,t-promptLength-1) : ''
  const ready = t >= end

  const visiblePrompt = promptVisible.startsWith('$')
    ? <><span className="term-sign">$</span>{promptVisible.length > 1 && <span className="term-command">{promptVisible.slice(1)}</span>}</>
    : promptVisible

  const visibleOutput = outputVisible.split('\n').map((line, lineIndex) => {
    const match = line.match(/^([^\n]*?)( {2,})(.*)$/)
    return <div className="term-output-line" key={lineIndex}>{match
      ? <><span className="term-label">{match[1]}</span><span className="term-value">{match[2]}{match[3]}</span></>
      : <span className="term-value">{line}</span>}</div>
  })

  return <article className="card">
    <div className={`term ${p.title === 'Agentic BI' ? 'term-tall' : ''}`}>
      <div className="term-chrome" aria-hidden="true"><i/><i/><i/><span>kushagra@portfolio: ~</span></div>
      <pre><span>{visiblePrompt}</span>{t > promptLength && <><br/>{visibleOutput}</>}<i className="term-cursor" /></pre>
    </div>
    <div className="screen">
      {!ready ? <span>booting…</span> : p.loom
        ? <iframe src={`https://www.loom.com/embed/${p.loom}`} title={`${p.title} demo`} allow="fullscreen" allowFullScreen/>
        : <span>Demo video coming soon</span>}
    </div>
    <h3>{p.title}</h3><p>{p.desc}</p>
    <div className="tags">{p.tags.map(x=><span key={x}>{x}</span>)}</div>
    {p.shots.length > 0 && <div className="shots">{p.shots.map(s=><a key={s} href={s} target="_blank" rel="noreferrer"><img src={s} alt={`${p.title} screenshot`} loading="lazy"/></a>)}</div>}
    {p.deploy && <p className="deploy">Deployment: {p.deploy}</p>}
    <p className="links">{p.repo && <a href={gh+p.repo} target="_blank" rel="noreferrer">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z" />
      </svg> View source</a>}
      {p.loom && <a href={`https://www.loom.com/share/${p.loom}`} target="_blank" rel="noreferrer">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22 10.903h-5.839l5.065-2.935-1.097-1.936-5.064 2.936L18 3.903l-1.935-1.097-2.936 5.065V2h-2.258v5.871L7.935 2.806 6 3.903l2.935 5.065-5.064-2.936-1.097 1.936 5.065 2.935H2v2.194h5.839l-5.065 2.935 1.097 1.936 5.064-2.936L6 20.097l1.935 1.097 2.936-5.065V22h2.258v-5.871l2.936 5.065L18 20.097l-2.935-5.065 5.064 2.936 1.097-1.936-5.065-2.935H22v-2.194ZM12 15.161A3.161 3.161 0 1 1 12 8.84a3.161 3.161 0 0 1 0 6.322Z" />
      </svg> Watch on Loom</a>}</p>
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
