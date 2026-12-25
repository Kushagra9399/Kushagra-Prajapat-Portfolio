import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import {
  ArrowUpRight, Mail, Download, Trophy, Medal,
  Code2, Database, Cloud, BrainCircuit, TerminalSquare, ExternalLink,
  MapPin, BriefcaseBusiness, GraduationCap, Award
} from 'lucide-react'

const achievements = [
  ['01','AgentX','Hackathon Winner'],
  ['02','3×','Unstop Winner'],
  ['03','Top 70','National Finalist, FinTech Olympiad 2025 (of 70,000)'],
  ['04','Top 200','Kaggle ML prediction: Road Accident Risk'],
]

import Showcase from './Showcase'
import Skills from './Skills'
import { Typer, Backdrop } from './Fx'

function Reveal({children, className=''}) {
  return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.7,ease:[.22,1,.36,1]}}>{children}</motion.div>
}

function App() {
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
    <Backdrop />

    <nav className="nav">
      <a className="brand" href="#top" aria-label="Go to top">
        <img src="/logo.svg" alt="KP"/><span>KP<span className="brand-dot">.</span></span>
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
          <h1><span>I build</span><br/><Typer /></h1>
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

      <div className="ticker" aria-label="Skills"><div>{[
        'PYTHON','LANGGRAPH','LANGCHAIN','RAG','MCP','FASTAPI','ASYNCIO','ONNX','POSTGRESQL','PGVECTOR','AWS','VERTEX AI','DOCKER','REACT','SQL','BASH','FLASK','MICROSERVICES','MULTITHREADING','WEBHOOKS','WEBGPU/WASM','GCP','AZURE','LINUX','CI/CD'
      ].map((skill, index) => <span key={`first-${skill}-${index}`}>{skill}<b>✦</b></span>).concat([
        'PYTHON','LANGGRAPH','LANGCHAIN','RAG','MCP','FASTAPI','ASYNCIO','ONNX','POSTGRESQL','PGVECTOR','AWS','VERTEX AI','DOCKER','REACT','SQL','BASH','FLASK','MICROSERVICES','MULTITHREADING','WEBHOOKS','WEBGPU/WASM','GCP','AZURE','LINUX','CI/CD'
      ].map((skill, index) => <span key={`second-${skill}-${index}`} aria-hidden="true">{skill}<b>✦</b></span>))}</div></div>

      <section className="section work" id="work">
        <Reveal className="section-heading"><span>01 / SELECTED WORK</span><h2>Built to solve.<br/><em>Designed to scale.</em></h2></Reveal>
        <Showcase />
      </section>

      <Skills />

      <section className="section experience" id="experience">
        <Reveal className="section-heading"><span>02 / EXPERIENCE</span><h2>Where code met<br/><em>real-world impact.</em></h2></Reveal>
        <div className="timeline">
          <Reveal className="timeline-item">
            <div className="timeline-meta">
              <BriefcaseBusiness/>
              <span>2026 — PRESENT</span>
            </div>
            <div>
              <small>PARALLEL MINDS</small>
              <h3>GenAI Intern</h3>
              <ul className="points">
                <li>Built supplier-specification matching against 600+ raw-material standards, at ~96% reported accuracy.</li>
                <li>Cut memory from 5.8 GB to 1.8 GB with asynchronous multi-worker and multithreaded processing.</li>
                <li>Added a 50 MB LRU cache for fuzzy and LLM search: cache hits fell from 1 s to 10 ms and LLM cost by ~70%.</li>
                <li>Replicated external records every 24 hours, bringing query latency from 3–4 s to ~800 ms.</li>
                <li>Integrated webhooks, Amazon SQS and Gemini on Vertex AI; prompt caching and model changes cut LLM cost ~30%.</li>
              </ul>
              <div className="tags stack">
                <span>Python</span>
                <span>AsyncIO</span>
                <span>Multithreading</span>
                <span>LRU caching</span>
                <span>OCR</span>
                <span>PostgreSQL</span>
                <span>Webhooks</span>
                <span>Celery</span>
                <span>Redis</span>
                <span>Amazon SQS</span>
                <span>Gemini SDK</span>
                <span>Vertex AI</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="timeline-item">
            <div className="timeline-meta">
              <BriefcaseBusiness/>
              <span>JAN — JUN 2026</span>
            </div>
            <div>
              <small>HANKER ANALYTICS</small>
              <h3>AI / ML Intern</h3>
              <ul className="points">
                <li>Built Python and FastAPI processing workflows and REST APIs over PostgreSQL and MySQL.</li>
                <li>Cut processing cost from $8–10 to $4–5 per run through model selection, caching and result reuse.</li>
                <li>Automated graph generation from application logs, with updates in about 1.5 s.</li>
                <li>Raised unit test coverage from 90% to 98% and removed dead code.</li>
              </ul>
              <div className="tags stack">
                <span>Python</span>
                <span>FastAPI</span>
                <span>REST APIs</span>
                <span>React</span>
                <span>PostgreSQL</span>
                <span>LangGraph</span>
                <span>Docker</span>
                <span>Tool Orchestration</span>
                <span>Caching</span>
                <span>Unit testing</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="timeline-item">
            <div className="timeline-meta">
              <GraduationCap/>
              <span>2023 — 2027</span>
            </div>
            <div>
              <small>IIIT PUNE</small>
              <h3>B.E. Information Technology</h3>
              <p>CGPA 8.56 / 10. Building a strong foundation across software engineering, AI and systems.</p>
            </div>
          </Reveal>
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

    <footer><a className="brand" href="#top"><img src="/logo.svg" alt="KP"/><span>KP.</span></a><p>© 2026 Kushagra Prajapat</p><div><a href="https://github.com/Kushagra9399">GitHub</a><a href="https://www.linkedin.com/in/kushagra-prajapat-93107b271/">LinkedIn</a><a href="https://leetcode.com/u/Kushagra_Prajapat/">LeetCode</a></div></footer>
  </>
}

export default App
