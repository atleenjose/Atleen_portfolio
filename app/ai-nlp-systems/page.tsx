import Header from "@/components/Header";
import Link from "next/link";

export default function IndustryProjects() {
  return (
<div className="portfolio">
<Header fixed={false} />
<main className="shell">
<section className="subhero">
<Link className="back" href="/#work">← Back to selected work</Link>
<p className="eyebrow">Industry experience · Sinergia Media Labs</p>
<h1>Conversational AI systems</h1>
<p className="lead">Production conversational systems connecting voice, chat, knowledge retrieval and automation.</p>
<div className="info">
<div><b>Role</b><span>Software Engineer</span>
</div>
<div><b>Platform experience</b><span>Jan 2023 to Aug 2025</span>
</div>
<div><b>Core stack</b><span>Python · Django REST · NLP</span>
</div>
</div>
<nav className="jumplink" aria-label="Case study topics">
<a href="#voice">Voice &amp; channels</a>
<a href="#retrieval">Retrieval &amp; LLMs</a>
<a href="#documents">Document intelligence</a>
<a href="#evaluation">Quality &amp; operations</a>
<a href="#additional">Other industry projects</a>
</nav>
</section>
<section className="case" id="voice">
<h2>Voice AI and multilingual channels</h2>
<p>Speech recognition, conversation state and spoken responses.</p>
<div className="arch">
<div className="archlabel">Conceptual voice processing flow</div>
<div className="archrow">
<div className="archnode"><b>01 · Input</b><small>Call or message</small>
</div>
<div className="archnode"><b>02 · Recognition</b><small>Speech recognition / language detection</small>
</div>
<div className="archnode"><b>03 · Conversation</b><small>Session context, intent and retrieval</small>
</div>
<div className="archnode"><b>04 · Response</b><small>Text to speech or channel message</small>
</div>
</div>
<p className="archnote">This diagram explains the workflow at a high level, not the internal deployment architecture.</p>
</div>
<div className="actions">
<a href="/OxylymArch.png" target="_blank" rel="noopener noreferrer" className="textlink">View existing platform architecture →</a>
</div>
<div className="grid2">
<article className="projectcard">
<h3>Speech recognition and spoken responses</h3>
<p>Voice integration using telephony webhooks.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Received recognized speech through Vonage/Nexmo Voice API callbacks and converted spoken input into text for downstream processing.</li>
<li>Sent responses back as spoken audio using telephony text to speech instructions, including SSML where configured.</li>
<li>Maintained conversation turns, supported keypad input, and handled silence, retries and fallback behavior.</li>
</ul></details>
<div className="tags"><span className="tag">Vonage Voice API</span><span className="tag">Dialogflow CX</span><span className="tag">Python</span><span className="tag">Redis</span>
</div>
</article>
<article className="projectcard">
<h3>WhatsApp and multilingual chat</h3>
<p>Channel integrations with contextual conversation handling.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Worked with Twilio and other WhatsApp integrations, template messages and session identifiers.</li>
<li>Detected user language, translated messages where required and routed requests into Dialogflow CX.</li>
<li>Supported web, Slack and email channel workflows alongside WhatsApp. Human escalation and transcript retrieval provided continuity across automated and human support.</li>
</ul></details>
<div className="tags"><span className="tag">Twilio</span><span className="tag">Google Cloud Translation</span><span className="tag">WebSocket</span>
</div>
</article>
</div>
</section>
<section className="case" id="retrieval">
<h2>Search, retrieval and LLM applications</h2>
<p>Semantic search and grounded responses over indexed content.</p>
<div className="arch">
<div className="archlabel">Conceptual retrieval flow</div>
<div className="archrow">
<div className="archnode"><b>01 · Sources</b><small>FAQs, documents, websites and transcripts</small>
</div>
<div className="archnode"><b>02 · Index</b><small>Clean and chunk text; compute embeddings</small>
</div>
<div className="archnode"><b>03 · Retrieve</b><small>Similarity search and filters</small>
</div>
<div className="archnode"><b>04 · Respond</b><small>Grounded answer or relevant source</small>
</div>
</div>
<p className="archnote">Retrieval strategies differed by use case. This is a simplified representation.</p>
</div>
<div className="grid2">
<article className="projectcard">
<h3>Semantic retrieval</h3>
<p>Built around document or FAQ similarity search.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Used Haystack embedding retrievers and dense passage retrieval, with metadata filtering, top k results and score thresholds.</li>
<li>Worked with Sentence Transformer and DPR encoders in different retrieval workflows, including 384 and 768 dimension embeddings. Local model assets included all-MiniLM-L6-v2.</li>
<li>Used extractive question answering and FAQ retrieval. One document workflow used 200 word chunks with a 10 word overlap.</li>
</ul></details>
<div className="tags"><span className="tag">Haystack</span><span className="tag">Sentence Transformers</span><span className="tag">DPR</span><span className="tag">Elasticsearch</span>
</div>
</article>
<article className="projectcard">
<h3>Web and conversational RAG</h3>
<p>Retrieval from indexed website content.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Ingested pages from sitemaps and allowed domains, extracted text, chunked content and indexed embeddings in Elasticsearch.</li>
<li>Integrated OpenAI text-embedding-ada-002 and LangChain conversational retrieval with configured prompts and limited conversation history.</li>
<li>Returned relevant sources, used uncertainty instructions and evaluated responses where applicable.</li>
</ul></details>
<div className="tags"><span className="tag">OpenAI</span><span className="tag">LangChain</span><span className="tag">Elasticsearch</span><span className="tag">Redis</span>
</div>
</article>
<article className="projectcard">
<h3>Transcript search</h3>
<p>Semantic search over indexed video transcripts.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Retrieved relevant transcript segments through vector similarity search and returned associated video links.</li>
<li>Connected search responses to the conversational webhook.</li>
<li>This feature searched existing text transcripts; it was not a video editing or media rendering system.</li>
</ul></details>
<div className="tags"><span className="tag">Embeddings</span><span className="tag">Elasticsearch</span><span className="tag">Python</span>
</div>
</article>
<article className="projectcard">
<h3>Workflow orchestration</h3>
<p>A shared service connected model output to user tasks.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Routed FAQs, surveys, callbacks and configured workflow paths.</li>
<li>Integrated Google Sheets and stored conversation logs for traceability.</li>
<li>Handled exceptions and maintained conversation context across requests.</li>
</ul></details>
<div className="tags"><span className="tag">Django REST</span><span className="tag">Google Sheets</span><span className="tag">Redis</span>
</div>
</article>
</div>
</section>
<section className="case" id="documents">
<h2>Document intelligence and content processing</h2>
<p>Extract, summarize and index documents.</p>
<div className="grid2">
<article className="projectcard">
<h3>Ingestion and extraction</h3>
<p>Knowledge base and document processing.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Processed uploaded documents, FAQs and structured content for retrieval workflows.</li>
<li>Used chunking and metadata to prepare content for searchable indexes.</li>
<li>Integrated document extraction workflows for PDFs, Word and Excel files with GPT 4o.</li>
</ul></details>
<div className="tags"><span className="tag">Haystack</span><span className="tag">OpenAI</span><span className="tag">Document extraction</span>
</div>
</article>
<article className="projectcard">
<h3>Summarization and classification</h3>
<p>Text analysis and FAQ generation.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Integrated summarization with a BART model and sentiment classification.</li>
<li>Supported FAQ generation, administrative review and approval.</li>
<li>Compared generated answers against reference answers using cosine similarity in one evaluation workflow.</li>
</ul></details>
<div className="tags"><span className="tag">Transformers</span><span className="tag">BART</span><span className="tag">Embeddings</span>
</div>
</article>
</div>
</section>
<section className="case" id="evaluation">
<h2>Quality, operations and platform administration</h2>
<p>Evaluation, escalation and operational reporting.</p>
<div className="grid2">
<article className="projectcard">
<h3>Email automation and response evaluation</h3>
<p>Support workflows for incoming messages.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Retrieved unread Gmail messages and applied sentiment analysis, FAQ retrieval or configured generation prompts.</li>
<li>Generated draft responses and evaluated them before proceeding; escalated unsuitable responses for human review.</li>
<li>Used notification and transcript workflows to support human agents.</li>
</ul></details>
<div className="tags"><span className="tag">Gmail</span><span className="tag">LLM APIs</span><span className="tag">Sentiment analysis</span>
</div>
</article>
<article className="projectcard">
<h3>Reporting and reliability</h3>
<p>Operational data and asynchronous services.</p>
<details className="detailtoggle"><summary>Technical details</summary><ul>
<li>Contributed to usage reports covering conversations, duration, failed intents, feedback, handoff and billing.</li>
<li>Supported exports, scheduled tasks and email reporting using Celery and cloud storage services.</li>
<li>Worked with Excel driven Dialogflow CX agent configuration, validation, versioning and deployment environments.</li>
</ul></details>
<div className="tags"><span className="tag">Celery</span><span className="tag">Redis</span><span className="tag">MySQL</span><span className="tag">Cloud services</span>
</div>
</article>
</div>
</section>
<section className="case" id="additional">
<h2>Other professional projects</h2>
<p>Backend applications, automation and analytics.</p>
<div className="pagegrid" style={{ marginTop: 20 }}>
<article className="projectcard">
<p className="eyebrow">Mar to Aug 2025</p>
<h3>HR chatbot</h3>
<p>Rasa based WhatsApp support bot with custom NLU, contextual conversation logic, Python backend and Redis.</p>
<div className="tags"><span className="tag">Rasa</span><span className="tag">WhatsApp</span><span className="tag">Redis</span>
</div>
<a href="/Altanfeethi.png" className="textlink" target="_blank" rel="noopener noreferrer">Existing architecture diagram →</a>
</article>
<article className="projectcard">
<p className="eyebrow">Aug to Sep 2023</p>
<h3>Structured SEO data processing</h3>
<p>File ingestion, web scraping, API enrichment, database schema design and asynchronous processing.</p>
<div className="tags"><span className="tag">Django REST</span><span className="tag">Celery</span>
</div>
</article>
<article className="projectcard">
<p className="eyebrow">Oct to Dec 2022</p>
<h3>Customer analytics dashboard</h3>
<p>Cloud usage aggregation, PostgreSQL data modeling, REST APIs and scheduled background processing for admin reporting.</p>
<div className="tags"><span className="tag">PostgreSQL</span><span className="tag">Django REST</span><span className="tag">Celery</span>
</div>
</article>
<article className="projectcard">
<p className="eyebrow">Jan to Oct 2022</p>
<h3>E-commerce backend</h3>
<p>Bulk procurement, order lifecycle, pricing logic, transactional data modeling and communication through Twilio.</p>
<div className="tags"><span className="tag">Django REST</span><span className="tag">Celery</span><span className="tag">Twilio</span>
</div>
</article>
<article className="projectcard">
<p className="eyebrow">Oct 2025 to present</p>
<h3>CEHD academic analytics</h3>
<p>Institutional data cleaning, reconciliation, Tableau Prep transformations, dashboards and academic reporting.</p>
<div className="tags"><span className="tag">Tableau</span><span className="tag">SQL</span><span className="tag">Excel</span>
</div>
<Link href="/analytics" className="textlink">View dashboards <span aria-hidden="true">→</span>
</Link>
</article>
</div>
<div className="note">This portfolio describes project features and engineering contributions at a high level. Proprietary source code, customer data and private configuration are not shared.</div>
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
