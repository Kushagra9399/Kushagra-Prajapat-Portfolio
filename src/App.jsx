import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import {
  ArrowUpRight, Mail, Download, Trophy, Medal,
  Code2, Database, Cloud, BrainCircuit, TerminalSquare, ExternalLink,
  MapPin, BriefcaseBusiness, GraduationCap, Award
} from 'lucide-react'

const projects = [
  { no:'01', title:'Privacy Browser Agent', type:'AI / Security', desc:'Browser-side PII protection and agentic workflows that redact sensitive data before model reasoning.', tags:['ONNX','WebGPU','FastAPI','LangGraph'], github:'https://github.com/Kushagra9399/Privacy_Browser_Extension', accent:'pink' },
  { no:'02', title:'Agentic Commerce', type:'AI / Commerce', desc:'A tool-calling shopping agent with human approval gates and a controlled checkout flow.', tags:['Groq','pgvector','Razorpay','RAG'], github:'https://github.com/Kushagra9399/AI-Commerce-Agent', accent:'yellow' },
  { no:'03', title:'MindGrade AI', type:'Systems / EdTech', desc:'Concurrent AI evaluation pipelines with bounded workers, retries and model fallback.', tags:['Gemini','AWS Bedrock','Python','Docker'], github:'https://github.com/Kushagra9399/MindGrade_AI', accent:'blue' },
  { no:'04', title:'Court Judgement Retrieval', type:'Search / NLP', desc:'Semantic retrieval experiments for legal documents and court judgements.', tags:['RAG','Embeddings','Search','Python'], github:'https://github.com/Kushagra9399/Court_Judgement', accent:'green' },
]

const achievements = [
  ['01','AgentX','Hackathon Winner'],['02','3×','Unstop Winner'],
  ['03','Top 70','of 70,000 — FinTech Olympiad'],['04','Top 200','Kaggle Road Accident Risk'],
]

function Reveal({children, className=''}) {
  return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.7,ease:[.22,1,.36,1]}}>{children}</motion.div>
}

function App() {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress,{stiffness:120,damping:30})

  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST')
    tick(); const id=setInterval(tick,30000); return () => clearInterval(id)
  },[])

  const copyEmail = async () => {
    await navigator.clipboard?.writeText('kushagraprajapat9399@gmail.com')
    setCopied(true); setTimeout(()=>setCopied(false),1800)
  }

  return <>
    <motion.div className="progress" style={{scaleX:progress}} />
    <div className="grain" />

    <nav className="nav">
      <a className="brand" href="#top" aria-label="Go to top">
        <img src="/portfolio_logo.jpg" alt="KP"/><span>KP<span className="brand-dot">.</span></span>
      </a>
      <div className="nav-links">
        <a href="#work">Work</a><a href="#experience">About</a><a href="#achievements">Proof</a>
      </div>
      <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Résumé</a>
    </nav>

    <main id="top">
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <motion.div className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}}>
          <motion.div className="availability" initial={{y:-12,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.2}}>
            <span className="pulse"/> Available for opportunities <span className="time">· {time}</span>
          </motion.div>
          <h1><span>I build</span><br/><em>intelligent systems.</em></h1>
          <p className="hero-lead">AI & backend engineer turning complex ideas into fast, reliable, and human-aware products.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore my work <ArrowUpRight size={18}/></a>
            <button className="button-ghost" onClick={copyEmail}>{copied ? 'Email copied!' : 'Copy email'} <Mail size={17}/></button>
          </div>
        </motion.div>

        <motion.div className="hero-orbit" initial={{scale:.8,opacity:0,rotate:-8}} animate={{scale:1,opacity:1,rotate:0}} transition={{duration:1,ease:[.22,1,.36,1],delay:.15}}>
          <div className="orbit-ring ring-one"><span><BrainCircuit/></span></div>
          <div className="orbit-ring ring-two"><span><Database/></span></div>
          <div className="orbit-core"><div className="core-mark">KP</div><small>ENGINEERING<br/>WITH INTENT</small></div>
        </motion.div>

        <div className="hero-footer">
          <span><MapPin size={14}/> Pune, India</span>
          <div><a href="https://github.com/Kushagra9399" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2/></a><a href="https://www.linkedin.com/in/kushagra-prajapat-93107b271/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink/></a><a href="mailto:kushagraprajapat9399@gmail.com" aria-label="Email"><Mail/></a></div>
        </div>
      </section>

      <div className="ticker" aria-label="Skills"><div>{['PYTHON','LANGGRAPH','RAG','FASTAPI','POSTGRESQL','AWS','DOCKER','SYSTEMS'].map(s=><span key={s}>{s}<b>✦</b></span>)}</div></div>

      <section className="section work" id="work">
        <Reveal className="section-heading"><span>01 / SELECTED WORK</span><h2>Built to solve.<br/><em>Designed to scale.</em></h2></Reveal>
        <div className="project-layout">
          <div className="project-tabs">
            {projects.map((p,i)=><button key={p.no} className={active===i?'active':''} onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)}>
              <span>{p.no}</span><div><small>{p.type}</small><strong>{p.title}</strong></div><ArrowUpRight/>
            </button>)}
          </div>
          <motion.article key={active} className={`project-card ${projects[active].accent}`} initial={{opacity:.4,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>
            <div className="project-card-top"><span>CASE STUDY / {projects[active].no}</span><Code2/></div>
            <div className="terminal">
              <div className="terminal-bar"><i/><i/><i/><span>system_output.py</span></div>
              <div className="terminal-body"><small>kushagra@portfolio $</small><code>run {projects[active].title.toLowerCase().replaceAll(' ','_')}</code><br/><br/><span className="ok">✓</span> system initialized<br/><span className="ok">✓</span> pipeline connected<br/><span className="ok">✓</span> ready for inference<em className="cursor">_</em></div>
            </div>
            <div className="project-info"><p>{projects[active].desc}</p><div className="tags">{projects[active].tags.map(t=><span key={t}>{t}</span>)}</div></div>
            <a className="project-link" href={projects[active].github} target="_blank" rel="noreferrer"><Code2 size={18}/> View source <ExternalLink size={15}/></a>
          </motion.article>
        </div>
      </section>

      <section className="section experience" id="experience">
        <Reveal className="section-heading"><span>02 / EXPERIENCE</span><h2>Where code met<br/><em>real-world impact.</em></h2></Reveal>
        <div className="timeline">
          <Reveal className="timeline-item"><div className="timeline-meta"><BriefcaseBusiness/><span>2026 — PRESENT</span></div><div><small>PARALLEL MINDS</small><h3>GenAI Intern</h3><p>Cut memory usage from 5.8 GB to 1.8 GB through multi-worker document processing. Matched supplier documents against 600+ standards at ~96% reported accuracy.</p></div></Reveal>
          <Reveal className="timeline-item"><div className="timeline-meta"><BriefcaseBusiness/><span>JAN — JUN 2026</span></div><div><small>HANKER ANALYTICS</small><h3>AI / ML Intern</h3><p>Reduced processing cost from $8–10 to $4–5 per run and raised test coverage from 90% to 98% across AI workflows.</p></div></Reveal>
          <Reveal className="timeline-item"><div className="timeline-meta"><GraduationCap/><span>2023 — 2027</span></div><div><small>IIIT PUNE</small><h3>B.E. Information Technology</h3><p>CGPA 8.56 / 10. Building a strong foundation across software engineering, AI and systems.</p></div></Reveal>
        </div>
      </section>

      <section className="section achievements" id="achievements">
        <Reveal className="section-heading"><span>03 / PROOF</span><h2>Small wins.<br/><em>Big momentum.</em></h2></Reveal>
        <div className="proof-grid">
          {achievements.map(([no,value,label])=><motion.div className="proof-card" key={no} whileHover={{y:-8,rotate:-1}}><span>{no}</span><strong>{value}</strong><p>{label}</p><Trophy/></motion.div>)}
        </div>
        <Reveal className="cert-strip">
          <div><Medal/><b>650+</b><span>LeetCode problems</span></div>
          <div><Trophy/><b>1618</b><span>Maximum rating</span></div>
          <div><Award/><b>Reliance</b><span>Foundation Scholar '23</span></div>
          <div><Cloud/><b>GCP</b><span>Data Engineer Pro</span></div>
        </Reveal>
      </section>

      <section className="contact">
        <div className="contact-orb"><TerminalSquare/></div>
        <Reveal><span>HAVE A PROBLEM WORTH SOLVING?</span><h2>Let’s build<br/><em>something useful.</em></h2><a className="button-primary" href="mailto:kushagraprajapat9399@gmail.com">Start a conversation <ArrowUpRight/></a></Reveal>
      </section>
    </main>

    <footer><a className="brand" href="#top"><img src="/portfolio_logo.jpg" alt="KP"/><span>KP.</span></a><p>© 2026 Kushagra Prajapat</p><div><a href="https://github.com/Kushagra9399">GitHub</a><a href="https://www.linkedin.com/in/kushagra-prajapat-93107b271/">LinkedIn</a><a href="https://leetcode.com/u/Kushagra_Prajapat/">LeetCode</a></div></footer>
  </>
}

export default App
