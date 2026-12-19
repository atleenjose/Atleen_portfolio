import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
<div className="portfolio">
<header className="nav">
<div className="shell navinner">
<Link href="/" className="wordmark"><span className="monogram" aria-hidden="true">aj</span> Atleen Jose</Link>
<nav className="navlinks" aria-label="Main navigation">
<Link href="/#work">Work</Link>
<Link href="/#profile">Profile</Link>
<Link href="/#experience">Experience</Link>
<Link href="/credentials">Credentials</Link>
<Link href="/#contact">Contact</Link>
<a className="navresume" href="/Resume_AtleenJose.pdf" target="_blank" rel="noopener noreferrer">Resume →</a>
</nav>
</div>
</header>
<main className="shell">
<section className="hero">
<div>
<p className="eyebrow">Software engineer · Data analyst · Philadelphia</p>
<h1>I build intelligent systems and turn data into <em>decisions.</em>
</h1>
<p className="lead">I’m Atleen Jose, a software engineer with nearly four years of industry experience in conversational AI and backend development, now pursuing an MS in Business Analytics at Temple University. I bring together practical AI, engineering and analytics to solve real problems.</p>
<div className="actions">
<a href="#work" className="btn primary">Explore my work <span aria-hidden="true">→</span>
</a>
<a href="/Resume_AtleenJose.pdf" className="btn">View resume <span aria-hidden="true">→</span>
</a>
</div>
</div>
<aside className="profilecard" aria-label="Atleen Jose profile">
<div className="profiletop">
<p>Based in Philadelphia, PA</p>
<p>Temple University</p>
</div>
<div className="initials" aria-hidden="true">Aj.</div>
<div>
<h3>Atleen Jose</h3>
<p className="role">Applied AI · Data engineering · Business analytics</p>
<div className="profilefoot">
<a href="https://github.com/atleenjose">GitHub →</a>
<a href="https://www.linkedin.com/in/atleen-jose-1603/">LinkedIn →</a>
<a href="#profile">About me ↓</a>
</div>
</div>
</aside>
</section>
<div className="facts">
<div className="fact"><strong>4 years</strong><span>Software engineering (approx.)</span>
</div>
<div className="fact"><strong>3.78</strong><span>MS Business Analytics GPA</span>
</div>
<div className="fact"><strong>May 2027</strong><span>Expected graduation</span>
</div>
</div>
<section className="section" id="work">
<div className="sectionhead">
<div>
<p className="eyebrow">Projects & experience</p>
<h2>Selected work</h2>
</div>
<p>Production AI systems, independent experiments and analytics projects.</p>
</div>
<article className="feature">
<div className="featurevisual">
<div className="visualtitle">CONCEPTUAL VOICE AI WORKFLOW</div>
<div className="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</div>
<div className="flowsmall"><span>Speech to text</span><span className="arrow" aria-hidden="true">→</span><span>Intent / retrieval</span><span className="arrow" aria-hidden="true">→</span><span>Spoken reply</span>
</div>
<div className="visualfoot">Voice · multilingual conversations · knowledge retrieval</div>
</div>
<div className="featurecopy">
<p className="eyebrow">Featured industry case study</p>
<h3>Conversational AI platform</h3>
<p>My work at Sinergia Media Labs included production voice and chat systems, semantic search, LLM powered responses, document intelligence, conversation analytics and human handoff.</p>
<div className="tags"><span className="tag">Python</span><span className="tag">Django REST</span><span className="tag">Dialogflow CX</span><span className="tag">OpenAI</span><span className="tag">Haystack</span><span className="tag">Elasticsearch</span>
</div>
<Link href="/ai-nlp-systems" className="btn primary">Explore the case study <span aria-hidden="true">→</span>
</Link>
</div>
</article>
<div className="grid3">
<article className="projectcard">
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
<div className="cardbody">
<h3>Text to SQL validation</h3>
<p>An experiment on how semantic context and validation rules improve the correctness of generated SQL.</p>
<div className="tags"><span className="tag">LLM evaluation</span><span className="tag">SQL</span><span className="tag">Python</span>
</div>
<Link href="/ai-projects#text-to-sql" className="textlink">View project <span aria-hidden="true">→</span>
</Link>
</div>
</article>
<article className="projectcard">
<div className="projectvisual">
<div className="bigmetric">2,000</div>
<div className="tiny">Synthetic transactions · Isolation Forest</div>
<div className="agentflow"><span>Pattern agent</span><span>Rule checker</span><span>Explainer</span>
</div>
</div>
<div className="cardbody">
<h3>Finance anomaly detector</h3>
<p>Detect unusual transaction patterns and produce structured explanations with a local LLM and agent workflows.</p>
<div className="tags"><span className="tag">LangGraph</span><span className="tag">Ollama</span><span className="tag">Isolation Forest</span>
</div>
<Link href="/ai-projects#finance" className="textlink">View project <span aria-hidden="true">→</span>
</Link>
</div>
</article>
<article className="projectcard">
<div className="projectvisual imagevisual"><Image src="/images/Enrollment-Intelligence-ML.png" alt="Enrollment intelligence dashboard with demographic and risk charts" width="2112" height="1184" />
</div>
<div className="cardbody">
<h3>Enrollment intelligence</h3>
<p>Predictive academic analytics with a deployed API, model explanations and a Power BI dashboard.</p>
<div className="tags"><span className="tag">FastAPI</span><span className="tag">Random Forest</span><span className="tag">Power BI</span>
</div>
<Link href="/data-ml-projects/enrollment-intelligence" className="textlink">View project <span aria-hidden="true">→</span>
</Link>
</div>
</article>
</div>
<div className="grid2">
<article className="projectcard">
<div className="projectvisual">
<div className="bigmetric">740</div>
<div className="tiny">Chatbot conversation records</div>
<div className="agentflow"><span>Question</span><span>SQL tools</span><span>Insight</span>
</div>
</div>
<div className="cardbody">
<h3>Agentic analytics</h3>
<p>A conversational analytics prototype that routes business questions to tools and SQL queries.</p>
<div className="tags"><span className="tag">Claude integration</span><span className="tag">Python</span><span className="tag">SQL</span>
</div>
<Link href="/ai-projects#agentic" className="textlink">View project <span aria-hidden="true">→</span>
</Link>
</div>
</article>
<article className="projectcard">
<div className="projectvisual imagevisual"><Image src="/images/PowerBI Dashboard Screenshot.png" alt="Power BI enrollment dashboard" width="2894" height="1646" />
</div>
<div className="cardbody">
<h3>Analytics &amp; dashboards</h3>
<p>Reporting, visualization, and data validation for academic and business decisions.</p>
<div className="tags"><span className="tag">Tableau</span><span className="tag">Power BI</span><span className="tag">SQL</span>
</div>
<Link href="/analytics" className="textlink">Explore dashboards <span aria-hidden="true">→</span>
</Link>
</div>
</article>
</div>
</section>
<section className="section">
<div className="sectionhead">
<div>
<h2>More to explore</h2>
</div>
<p>The full collection of my professional and academic work.</p>
</div>
<div className="collectionwrap">
<Link href="/ai-nlp-systems" className="collection">
<h3>Industry projects →</h3>
<p>Voice AI, HR chatbots, backend services and operational systems.</p>
</Link>
<Link href="/data-ml-projects" className="collection">
<h3>Data &amp; machine learning →</h3>
<p>Classification, prediction, optimization and notebooks.</p>
</Link>
<Link href="/analytics" className="collection">
<h3>Business intelligence →</h3>
<p>Interactive dashboards and analysis.</p>
</Link>
<Link href="/stakeholder-framework" className="collection">
<h3>Stakeholder frameworks →</h3>
<p>Requirements, data quality and analytical decision making.</p>
</Link>
</div>
</section>
<section className="section" id="profile">
<div className="aboutgrid">
<div className="abouttext">
<p className="eyebrow">Profile</p>
<h2>From engineering to analytics.</h2>
<p>I started my career as a software engineer in Kerala, India, building backend applications and conversational AI solutions. Moving into business analytics gave me a new perspective on how the systems we build can inform better decisions.</p>
<p>Today, I work on institutional analytics at Temple and explore LLM reliability, retrieval, AI agents and predictive models through independent projects.</p>
<p>Beyond work and studies, I also serve as Vice President of Marketing and Communications for Temple’s CyberDefense student professional organization.</p>
<div className="actions">
<Link href="/credentials" className="btn">Education &amp; credentials <span aria-hidden="true">→</span>
</Link>
<a href="https://public.tableau.com/app/profile/atleen.jose/vizzes" className="btn">Tableau Public <span aria-hidden="true">→</span>
</a>
</div>
</div>
<div id="experience">
<div className="timeline">
<article>
<p className="date">Oct 2025 to present</p>
<h3>Data Analyst · Temple University, CEHD</h3>
<p>Academic data validation, Tableau Prep flows, reporting datasets and dashboards for enrollment, admission, student lifecycle and operational reporting.</p>
<Link href="/analytics" className="textlink">Analytics projects <span aria-hidden="true">→</span>
</Link>
</article>
<article>
<p className="date">Oct 2021 to Aug 2025</p>
<h3>Software Engineer · Sinergia Media Labs</h3>
<p>Conversational AI, NLP, knowledge retrieval, web services, data processing and platform analytics.</p>
<Link href="/ai-nlp-systems" className="textlink">Industry case studies <span aria-hidden="true">→</span>
</Link>
</article>
<article>
<p className="date">2025 to 2027 (expected)</p>
<h3>MS Business Analytics · Temple University</h3>
<p>Fox School of Business · GPA 3.78 · Machine learning, analytics, experiments and information systems.</p>
</article>
<article>
<p className="date">2017 to 2021</p>
<h3>BTech · Electronics &amp; Communication Engineering</h3>
<p>College of Engineering Chengannur, Kerala, India.</p>
</article>
</div>
</div>
</div>
</section>
<section className="section">
<div className="sectionhead">
<div>
<h2>Tools I work with</h2>
</div>
<p>From API development and AI pipelines to reporting and evaluation.</p>
</div>
<div className="stackgrid">
<div className="stackitem">
<h3>AI &amp; NLP</h3>
<p>OpenAI · Dialogflow CX · Rasa · LangChain · Haystack · LangGraph · Sentence Transformers · Ollama</p>
</div>
<div className="stackitem">
<h3>Engineering</h3>
<p>Python · Django REST · FastAPI · Redis · Celery · Docker · AWS · GCP · Git · TypeScript / Next.js</p>
</div>
<div className="stackitem">
<h3>Data &amp; ML</h3>
<p>SQL · PostgreSQL · MySQL · Elasticsearch · scikit-learn · pandas · R · BigQuery</p>
</div>
<div className="stackitem">
<h3>Analytics &amp; BI</h3>
<p>Tableau · Tableau Prep · Power BI · Excel · IBM Cognos · data validation · reporting</p>
</div>
</div>
</section>
<section className="contact" id="contact">
<div>
<p className="eyebrow">Contact</p>
<h2>Let’s connect.</h2>
<p>I’m interested in opportunities across applied AI, analytics engineering, data science and business intelligence.</p>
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
