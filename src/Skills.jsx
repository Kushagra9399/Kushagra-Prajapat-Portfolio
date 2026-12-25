const groups = {
  'Languages':'Python, Java, C++, JavaScript, TypeScript, SQL, Bash',
  'Backend':'FastAPI, Flask, REST APIs, Microservices, AsyncIO, Multithreading, Webhooks, WebSockets, Amazon SQS, Background Processing, JWT, Alembic, ORM, Unit testing, pytest',
  'AI engineering':'Agentic AI, Multi-agent systems, LangGraph, LangChain, RAG, MCP, Tool orchestration, Prompt caching, ONNX, WebGPU/WASM, Gemini, Vertex AI',
  'Data':'PostgreSQL, MySQL, MongoDB, SQLite, DuckDB, pgvector, ChromaDB, Pandas, Query optimization, Replication, Caching (TTL & LRU)',
  'Cloud and tools':'AWS, Azure, GCP, Docker, Linux, CI/CD, Git, Postman, pytest, React, Render, Vercel, Netlify',
}
export default function Skills() {
  return <section className="section" id="skills"><div className="section-heading"><span>03 / TECHNICAL SKILLS</span><h2>Skills that power<br/><em>the systems I build.</em></h2></div>
    {Object.entries(groups).map(([g,s])=><div className="skill-row" key={g}><h3>{g}</h3><div className="tags">{s.split(', ').map(x=><span key={x}>{x}</span>)}</div></div>)}
  </section>
}
