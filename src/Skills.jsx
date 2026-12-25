const groups = {
  'Languages':'Python, Java, C++, JavaScript, TypeScript, SQL, Bash',
  'Backend':'FastAPI, Flask, REST APIs, Microservices, AsyncIO, Multithreading, Webhooks, WebSockets, Amazon SQS',
  'AI engineering':'Agentic AI, Multi-agent systems, LangGraph, LangChain, RAG, MCP, Tool orchestration, Prompt caching, ONNX, WebGPU/WASM, Gemini, Vertex AI',
  'Data':'PostgreSQL, MySQL, MongoDB, SQLite, DuckDB, pgvector, ChromaDB, Pandas, Query optimization, Replication',
  'Cloud and tools':'AWS, Azure, GCP, Docker, Linux, CI/CD, Git, Postman, pytest, React',
}
export default function Skills() {
  return <section className="section" id="skills"><h2>Toolbox</h2>
    {Object.entries(groups).map(([g,s])=><div className="skill-row" key={g}><h3>{g}</h3><div className="tags">{s.split(', ').map(x=><span key={x}>{x}</span>)}</div></div>)}
  </section>
}
