import Header from "@/components/Header";
import Link from "next/link";

export default function AppliedAIProjects() {
  return (
<div className="portfolio">
<Header fixed={false} />
<main className="shell">
<section className="subhero">
<Link className="back" href="/#work">← Back to selected work</Link>
<p className="eyebrow">Independent projects</p>
<h1>Applied AI experiments</h1>
<p className="lead">Prototypes exploring reliable LLM applications, ML and tool use.</p>
<nav className="jumplink" aria-label="Projects">
<a href="#text-to-sql">Text to SQL</a>
<a href="#finance">Finance anomaly detection</a>
<a href="#agentic">Agentic analytics</a>
</nav>
</section>
<section className="case" id="text-to-sql">
<h2>Text to SQL semantic validation</h2>
<p>Can semantic context and validation improve SQL accuracy?</p>
<div className="grid2">
<div className="projectcard" style={{ padding: 0 }}>
<div className="projectvisual">
<div className="bigmetric">10% → 50%</div>
<div className="tiny">Numerical answer accuracy · 10 questions</div>
<div className="metricrow"><span>Baseline</span>
<div className="meter"><i className="base"></i>
</div><strong>10%</strong>
</div>
<div className="metricrow"><span>Context</span>
<div className="meter"><i className="context"></i>
</div><strong>50%</strong>
</div>
</div>
</div>
<div className="projectcard">
<h3>Evaluation focus</h3>
<p>Correct answers matter more than simply producing executable SQL.</p>
<a href="https://github.com/atleenjose/text-to-sql-semantic-validation" className="textlink">Source code <span aria-hidden="true">→</span>
</a>
</div>
</div>
<div className="grid2">
<article className="projectcard">
<h3>Method</h3>
<p>Two approaches tested across the same small question set.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Compared baseline SQL generation against generation with added semantic context.</li>
<li>Checked SQL execution and final numerical answer accuracy separately.</li>
<li>Built a validation layer to catch business logic errors, not just syntax failures.</li>
</ul></details>
<div className="tags"><span className="tag">Python</span><span className="tag">SQL</span><span className="tag">LLM evaluation</span>
</div>
</article>
<article className="projectcard">
<h3>Results and limitations</h3>
<p>The small ten question comparison improved from 1/10 to 5/10; not a general performance benchmark.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>SQL executability improved from 7/10 to 8/10.</li>
<li>On 60 previously saved SQL queries, the validation rules rejected 42 of 42 incorrect queries and accepted 17 of 18 correct ones.</li>
<li>The regression set was not independent. The 10 question sample is small and does not establish general performance.</li>
</ul></details>
<div className="tags"><span className="tag">Semantic context</span><span className="tag">Regression checks</span>
</div>
</article>
</div>
</section>
<section className="case" id="finance">
<h2>Finance anomaly detector</h2>
<p>Machine learning flags anomalies; a local model helps explain them.</p>
<div className="arch">
<div className="archlabel">Conceptual analysis flow</div>
<div className="archrow">
<div className="archnode"><b>Transactions</b><small>Synthetic input data</small>
</div>
<div className="archnode"><b>Detect</b><small>Isolation Forest flags</small>
</div>
<div className="archnode"><b>Check</b><small>Pattern and rule agents</small>
</div>
<div className="archnode"><b>Explain</b><small>Local model generates narrative</small>
</div>
</div>
<p className="archnote">Prototype for learning and experimentation.</p>
</div>
<div className="actions">
<a href="https://github.com/atleenjose/finance-anomaly-detector" className="btn primary">Source code <span aria-hidden="true">→</span>
</a>
</div>
<div className="grid2">
<article className="projectcard">
<h3>Detection</h3>
<p>Isolation Forest applied to 2,000 synthetic transaction records.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Used a configured contamination rate of 5% to identify unusual patterns.</li>
<li>Kept detection separate from explanation to make the pipeline easier to reason about.</li>
<li>Used synthetic records; flagged anomalies are not verified fraud.</li>
</ul></details>
<div className="tags"><span className="tag">scikit-learn</span><span className="tag">Python</span>
</div>
</article>
<article className="projectcard">
<h3>Agent workflow</h3>
<p>A structured local model workflow.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Pattern agent identifies patterns, rule checker evaluates configured rules and explainer provides a narrative.</li>
<li>Used LangGraph for orchestration and a local Phi3 model via Ollama.</li>
<li>Demonstrates how to combine deterministic analysis and model based explanation.</li>
</ul></details>
<div className="tags"><span className="tag">LangGraph</span><span className="tag">Ollama</span><span className="tag">Phi3</span>
</div>
</article>
</div>
</section>
<section className="case" id="agentic">
<h2>Agentic analytics</h2>
<p>Natural language questions and tool calls over chatbot usage data.</p>
<div className="actions">
<a href="https://github.com/atleenjose/agentic_analytics" className="btn primary">Source code <span aria-hidden="true">→</span>
</a>
</div>
<div className="grid2">
<article className="projectcard">
<h3>Data and tools</h3>
<p>Analyzed 740 chatbot conversation records.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Created tools for retrieving metrics and querying structured data.</li>
<li>Explored conversation cost, usage and anomalies through SQL and Python.</li>
<li>Separated analysis functions from the conversational interface.</li>
</ul></details>
<div className="tags"><span className="tag">Python</span><span className="tag">SQL</span><span className="tag">Tool calling</span>
</div>
</article>
<article className="projectcard">
<h3>LLM integration</h3>
<p>Integrated a Claude based interaction path alongside a mock mode.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Designed the agent to route questions to relevant analytics tools.</li>
<li>Used mock mode for demonstrations without depending on live model credentials.</li>
<li>Prototype results should not be interpreted as full production validation.</li>
</ul></details>
<div className="tags"><span className="tag">Claude integration</span><span className="tag">Agentic analytics</span>
</div>
</article>
</div>
</section>
<section className="contact" id="contact">
<div>
<p className="eyebrow">Contact</p>
<h2>Let’s connect.</h2>
<p>Applied AI, engineering and analytics.</p>
</div>
<div className="actions">
<a href="mailto:atleenjose@gmail.com" className="btn primary">Email me <span aria-hidden="true">→</span>
</a>
<a href="https://www.linkedin.com/in/atleen-jose-1603/" className="btn">LinkedIn <span aria-hidden="true">→</span>
</a>
</div>
</section>
</main>
<footer className="footer">
<div className="shell footerinner"><span>© 2026 Atleen Jose</span><span>Philadelphia, Pennsylvania · <a href="https://github.com/atleenjose">GitHub</a> · <a href="https://www.linkedin.com/in/atleen-jose-1603/">LinkedIn</a></span>
</div>
</footer>
</div>
  );
}
