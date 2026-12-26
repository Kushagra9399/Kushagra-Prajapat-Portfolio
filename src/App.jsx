import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import {
  ArrowUpRight, Mail, Download, Trophy, Medal,
  Code2, Database, Cloud, BrainCircuit, TerminalSquare, ExternalLink,
  MapPin, BriefcaseBusiness, GraduationCap, Award, Sun, Moon
} from 'lucide-react'

const achievements = [
  ['01','AgentX','Hackathon Winner'],
  ['02','3×','Unstop Winner'],
  ['03','Semifinalist','FinTech Olympiad 2025'],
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
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress,{stiffness:120,damping:30})

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }, [theme])

  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST')
    tick(); const id=setInterval(tick,30000); return () => clearInterval(id)
  },[])

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText('kushagraprajapat9399@gmail.com')
      setCopied(true)
    } catch {
      setCopied(false)
    }
    window.setTimeout(() => setCopied(false), 1800)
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
        <a href="#experience">Experience</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#certifications">Certifications</a>
      </div>
      <div className="nav-actions"><button className="theme-toggle" type="button" onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} aria-pressed={theme === 'dark'}>{theme === 'light' ? <Moon size={15}/> : <Sun size={15}/>}<span>{theme === 'light' ? 'Dark' : 'Light'} mode</span></button><a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Résumé</a></div>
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
            <a className="button-primary" href="#work">Explore my projects <ArrowUpRight size={18}/></a>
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

      <section className="section experience" id="experience">
        <Reveal className="section-heading"><span>01 / EXPERIENCE</span><h2>Where code met<br/><em>real-world impact.</em></h2></Reveal>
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
              <p>CGPA 8.56 / 10. </p>
              <ul className="points">
                <li>Building a strong foundation across software engineering, AI and systems.</li>
                <li>Gained knowledge in machine learning and data analysis.</li>
                <li>Participated in various coding competitions and hackathons.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section work" id="work">
        <Reveal className="section-heading"><span>02 / PROJECTS</span><h2>Built to solve.<br/><em>Designed to scale.</em></h2></Reveal>
        <Showcase />
      </section>

      <Skills />

      <section className="section achievements" id="achievements">
        <Reveal className="section-heading"><span>04 / ACHIEVEMENTS</span><h2>Small wins.<br/><em>Big momentum.</em></h2></Reveal>
        <div className="proof-grid">
          {achievements.map(([no,value,label])=><motion.div className="proof-card" key={no} whileHover={{y:-8,rotate:-1}}><span>{no}</span><strong>{value}</strong><p>{label}</p><Trophy/></motion.div>)}
        </div>
        <Reveal className="cert-strip">
          <div><Medal/><b>650+</b><span>LeetCode problems</span></div>
          <div><Trophy/><b>1618</b><span>Maximum rating</span></div>
          <div><Award/><b>Reliance</b><span>Foundation Scholar '23</span></div>
        </Reveal>
      </section>

      <section className="section certifications" id="certifications">
        <Reveal className="section-heading"><span>05 / CERTIFICATIONS</span><h2>Learning backed<br/><em>by credentials.</em></h2></Reveal>
        <div className="cert-grid">
          <article className="cert-card cert-featured">
            <div className="cert-mark"><Cloud /></div>
            <div className="cert-copy">
              <span className="cert-issuer">GOOGLE CLOUD</span>
              <h3>Professional Data Engineer</h3>
              <p>Professional certification in designing, building and managing data-processing systems on Google Cloud.</p>
              <a href="https://www.credly.com/badges/31bccd00-9d00-40e3-b22d-e5f645514315/public_url" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
          <article className="cert-card">
            <div className="cert-mark"><Award /></div>
            <div className="cert-copy">
              <span className="cert-issuer">ORACLE</span>
              <h3>OCI Generative AI Professional</h3>
              <p>Oracle Cloud Infrastructure · 2025</p>
              <a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=E6DAF341DE55A365A6AA91EDE614E410B1AF35D5636A0DCF23AA005BCD693C39" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
          <article className="cert-card">
            <div className="cert-mark"><Database /></div>
            <div className="cert-copy">
              <span className="cert-issuer">ORACLE</span>
              <h3>OCI Data Science Professional</h3>
              <p>Oracle Cloud Infrastructure · 2025</p>
              <a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=95254B74CED371D3BD24A3A36BC090447F8DD5FFBBEFA3043E461FEF8491768A" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
          <article className="cert-card cert-featured">
            <div className="cert-mark"><Code2 /></div>
            <div className="cert-copy">
              <span className="cert-issuer">CISCO NETWORKING ACADEMY</span>
              <h3>Python Essentials 1 &amp; 2</h3>
              <p>Python programming foundations and practical programming concepts.</p>
              <a href="https://www.credly.com/badges/4f71fec1-cec1-4b5c-ad57-7db9fe3598a1/public_url" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
          <article className="cert-card cert-featured">
            <div className="cert-mark"><BrainCircuit /></div>
            <div className="cert-copy">
              <span className="cert-issuer">COURSERA · ANTHROPIC</span>
              <h3>Model Context Protocol (MCP)</h3>
              <p>Coursework covering the Model Context Protocol ecosystem.</p>
              <a href="https://www.coursera.org/account/accomplishments/verify/Y6S2OLQ6PZUC" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
          <article className="cert-card">
            <div className="cert-mark"><BrainCircuit /></div>
            <div className="cert-copy">
              <span className="cert-issuer">COURSERA · IBM</span>
              <h3>Python for Data Science & AI: Hands-On Development</h3>
              <p>Python programming including numpy and pandas. Tools like Jupyter Notebook and Tableau.</p>
              <a href="https://www.coursera.org/account/accomplishments/verify/6K46TJQ0TKR5" target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14}/></a>
            </div>
          </article>
        </div>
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
