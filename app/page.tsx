import Header from "@/components/Header";
import Link from "next/link";
import Image from "next/image";

const tools = [
  { title: "AI & NLP",Color:"violet", names: ["OpenAI", "Dialogflow CX", "Rasa", "LangChain", "Haystack", "LangGraph", "Sentence Transformers", "Ollama"] },
  { title: "Engineering",Color:"blue", names: ["Python", "Django REST", "FastAPI", "Redis", "Celery", "Docker", "AWS", "GCP", "Git", "Next.js"] },
  { title: "Data & ML",Color:"cyan", names: ["SQL", "PostgreSQL", "Elasticsearch", "scikit-learn", "pandas", "R", "BigQuery", "MySQL"] },
  { title: "Analytics",Color:"pink", names: ["Tableau", "Tableau Prep", "Power BI", "Excel", "IBM Cognos"] },
];

export default function Home() {
  return (
    <div className="portfolio home">
      <Header fixed={false} />

      <main className="shell">
        <section className="hero" id="profile">
          <div className="hero-copy">
            <p className="eyebrow">Software engineer · Data analyst</p>
            <h1>Hi, I’m Atleen.<br/><em>AI meets data.</em></h1>
            <p className="lead">I build conversational AI, intelligent applications and analytics systems. Currently pursuing my MS in Business Analytics at Temple University.</p>
            <div className="actions"><a href="#work" className="btn primary">Explore my work <span aria-hidden="true">→</span></a><a href="https://github.com/atleenjose" className="btn">GitHub →</a><a href="https://www.linkedin.com/in/atleen-jose-1603/" className="btn">LinkedIn →</a></div>
            <div className="hero-facts">
              <div><strong>4 yrs</strong><span>Software engineering</span></div>
              <div><strong>3.82</strong><span>Graduate GPA</span></div>
              <div><strong>2027</strong><span>MS graduation</span></div>
            </div>
          </div>
          <aside className="portrait-panel" aria-label="Atleen Jose profile">
            <div className="portrait-frame"><Image className="portrait-image" src="/images/atleen_profile.jpg" alt="Atleen Jose" width={1200} height={1600} sizes="(max-width: 660px) 90vw, 360px" priority /></div>
            <div className="profile-label"><strong>Atleen Jose</strong><span>Philadelphia, PA · Temple University</span></div>
            <div className="profile-disciplines"><span>Applied AI</span><span>Data engineering</span><span>Business analytics</span></div>
          </aside>
        </section>

        <section className="section" id="work">
          <div className="sectionhead"><div><h2>Selected work</h2></div><p>Industry experience and independent projects</p></div>
          <article className="feature">
            <div className="featurevisual">
              <div className="visualtitle"><span className="status-dot"></span> Voice AI · Conceptual workflow</div>
              <div className="voice-illustration"><div className="voice-orbit orbit-one"></div><div className="voice-orbit orbit-two"></div><div className="wave" aria-hidden="true">{Array.from({length:35},(_,i)=><i key={i}/>)}</div></div>
              <div className="flowsmall"><span>Speech to text</span><span className="arrow" aria-hidden="true">→</span><span>Intent &amp; retrieval</span><span className="arrow" aria-hidden="true">→</span><span>Spoken reply</span></div>
            </div>
            <div className="featurecopy"><p className="eyebrow">Industry experience</p><h3>Conversational AI platform</h3><p>Voice, multilingual chat, RAG, semantic search, document intelligence and human handoff.</p>
              <div className="tags"><span className="tag">Python</span><span className="tag">Dialogflow CX</span><span className="tag">OpenAI</span><span className="tag">Haystack</span></div>
              <Link href="/ai-nlp-systems" className="btn primary">View case study <span aria-hidden="true">→</span></Link>
            </div>
          </article>
          <div className="sectionhead" style={{marginTop:32,marginBottom:12}}>
            <div><h2>AI performance &amp; evaluation</h2></div>
            <Link href="/analytics/chatbot-analytics" className="textlink">AI Model Performance dashboard →</Link>
          </div>
          <div className="grid3 project-grid">
            <article className="projectcard accent-violet">
              <div className="projectvisual imagevisual"><Image src="/images/chatbot_knn.png" alt="Chatbot conversation cost prediction results" width={1200} height={760}/></div>
              <div className="cardbody"><h3>Predicting chatbot conversation cost</h3><p>KNN regression on early conversation signals to estimate total AI spend.</p><div className="tags"><span className="tag">KNN regression</span><span className="tag">Cost analysis</span></div><Link href="/data-ml-projects/chatbot-cost-knn" className="textlink">View project &amp; notebook →</Link></div>
            </article>
            <article className="projectcard accent-cyan">
              <div className="projectvisual imagevisual"><Image src="/images/classification.png" alt="Chatbot classification model evaluation" width={1200} height={760}/></div>
              <div className="cardbody"><h3>Predicting chatbot conversation success</h3><p>Compare KNN, logistic regression, LDA and QDA on simulated chatbot interactions.</p><div className="tags"><span className="tag">Classification</span><span className="tag">Precision, recall, F1</span></div><Link href="/data-ml-projects/chatbot-satisfaction-classification" className="textlink">View project &amp; notebook →</Link></div>
            </article>
            <article className="projectcard accent-blue">
              <div className="projectvisual imagevisual"><Image src="/images/knowledge_optimization.png" alt="Knowledge base optimization model visualization" width={1200} height={760}/></div>
              <div className="cardbody"><h3>AI knowledge base optimization</h3><p>Random Forest and feature importance to understand query success and retrieval gaps.</p><div className="tags"><span className="tag">Random Forest</span><span className="tag">Retrieval analysis</span></div><Link href="/data-ml-projects/ai-knowledge-base-optimization" className="textlink">View project &amp; notebook →</Link></div>
            </article>
          </div>
          <div className="sectionhead" style={{marginTop:32,marginBottom:12}}><h2>More projects</h2><Link href="/data-ml-projects" className="textlink">Browse all data &amp; ML projects →</Link></div>
          <div className="grid3 project-grid">
            <article className="projectcard accent-violet">
              <div className="projectvisual metric-visual"><div className="visualtitle">Numerical answer accuracy</div><div className="bigmetric">10% <span>→</span> 50%</div><div className="metricrow"><span>Baseline</span><div className="meter"><i className="base"/></div><strong>10%</strong></div><div className="metricrow"><span>With context</span><div className="meter"><i className="context"/></div><strong>50%</strong></div><div className="tiny">10 question evaluation</div></div>
              <div className="cardbody"><h3>Text to SQL validation</h3><p>Evaluating LLM generated SQL with business logic and semantic context.</p><div className="tags"><span className="tag">LLM evaluation</span><span className="tag">SQL</span></div><Link href="/ai-projects#text-to-sql" className="textlink">View project →</Link></div>
            </article>
            <article className="projectcard accent-cyan">
              <div className="projectvisual imagevisual"><Image src="/images/Enrollment-Intelligence-ML.png" alt="Student enrollment dashboard" width={2112} height={1184}/></div>
              <div className="cardbody"><h3>Enrollment intelligence</h3><p>Predictive analytics for student outcomes across 4,424 records.</p><div className="tags"><span className="tag">Random Forest</span><span className="tag">Power BI</span></div><Link href="/data-ml-projects/enrollment-intelligence" className="textlink">View project →</Link></div>
            </article>
            <article className="projectcard accent-blue">
              <div className="projectvisual financial-visual"><div className="visualtitle">Synthetic transaction data</div><div className="bigmetric">2,000</div><div className="agentflow"><span>Detect</span><span>Check</span><span>Explain</span></div><div className="tiny">Isolation Forest · LangGraph</div></div>
              <div className="cardbody"><h3>Finance anomaly detector</h3><p>Machine learning detection with local model explanations.</p><div className="tags"><span className="tag">Ollama</span><span className="tag">LangGraph</span></div><Link href="/ai-projects#finance" className="textlink">View project →</Link></div>
            </article>
            <article className="projectcard accent-pink">
              <div className="projectvisual agent-visual"><div className="visualtitle">Chatbot usage dataset</div><div className="bigmetric">740 <span>records</span></div><div className="agentflow"><span>Question</span><span>SQL tools</span><span>Insight</span></div><div className="tiny">Conversational analytics prototype</div></div>
              <div className="cardbody"><h3>Agentic analytics</h3><p>Natural language queries routed to analytics tools.</p><div className="tags"><span className="tag">Claude integration</span><span className="tag">Python</span></div><Link href="/ai-projects#agentic" className="textlink">View project →</Link></div>
            </article>
            <article className="projectcard accent-cyan">
              <div className="projectvisual imagevisual"><Image src="/images/PowerBI Dashboard Screenshot.png" alt="Power BI dashboard screenshot" width={2894} height={1646}/></div>
              <div className="cardbody"><h3>Business intelligence</h3><p>Dashboard design, data validation and reporting.</p><div className="tags"><span className="tag">Tableau</span><span className="tag">Power BI</span></div><Link href="/analytics" className="textlink">View dashboards →</Link></div>
            </article>
            <article className="projectcard accent-blue">
              <div className="projectvisual imagevisual"><Image src="/images/ny-collisions-injury-prediction.webp" alt="Motor vehicle collision injury prediction project" width={1200} height={760}/></div>
              <div className="cardbody"><h3>Machine learning</h3><p>Prediction, classification and model evaluation.</p><div className="tags"><span className="tag">Python</span><span className="tag">scikit-learn</span></div><Link href="/data-ml-projects" className="textlink">View all projects →</Link></div>
            </article>
          </div>
          <div className="collectionwrap compact-collections">
            <Link href="/ai-projects" className="collection"><h3>Applied AI projects →</h3></Link>
            <Link href="/stakeholder-framework" className="collection"><h3>Stakeholder framework →</h3></Link>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="sectionhead"><div><h2>My journey</h2></div><Link href="/credentials" className="textlink">Education &amp; credentials →</Link></div>
          <div className="journey-grid">
            <article className="journey-card"><span className="journey-dot cyan"></span><p className="date">Oct 2025 – Present</p><h3>Data Analyst</h3><p>Temple University, CEHD</p><details><summary>More about my work</summary><p>Data preparation, validation, institutional reporting and Tableau dashboards for academic leadership.</p></details></article>
            <article className="journey-card"><span className="journey-dot violet"></span><p className="date">Oct 2021 – Aug 2025</p><h3>Software Engineer</h3><p>Sinergia Media Labs</p><details><summary>More about my work</summary><p>Production AI systems, conversational interfaces, NLP, retrieval, backend services and cloud integrations.</p></details></article>
            <article className="journey-card"><span className="journey-dot blue"></span><p className="date">2025 – May 2027</p><h3>MS Business Analytics</h3><p>Temple University · 3.82 GPA</p><details><summary>More about my studies</summary><p>Machine learning, business intelligence, experiments and information systems. VP of Marketing and Communications, CyberDefense student professional organization.</p></details></article>
            <article className="journey-card"><span className="journey-dot pink"></span><p className="date">2017 – 2021</p><h3>BTech ECE</h3><p>College of Engineering Chengannur</p><details><summary>More about my studies</summary><p>Electronics and Communication Engineering, Kerala, India.</p></details></article>
          </div>
        </section>

        <section className="section skills-section">
          <div className="sectionhead"><h2>Technical toolkit</h2></div>
          <div className="stackgrid">{tools.map(tool => <article className={"stackitem accent-"+tool.Color} key={tool.title}><h3>{tool.title}</h3><div className="tags">{tool.names.map(name=><span className="tag" key={name}>{name}</span>)}</div></article>)}</div>
        </section>
        <section className="contact" id="contact"><div><h2>Let’s connect.</h2><p>Open to conversations about AI, software engineering and analytics.</p></div><div className="actions"><a href="mailto:atleenjose@gmail.com" className="btn primary">Email me →</a><a href="https://www.linkedin.com/in/atleen-jose-1603/" className="btn">LinkedIn →</a></div></section>
      </main>
      <footer className="footer"><div className="shell footerinner"><span>© 2026 Atleen Jose</span><span><a href="https://github.com/atleenjose">GitHub</a> · <a href="https://public.tableau.com/app/profile/atleen.jose/vizzes">Tableau Public</a> · Philadelphia, PA</span></div></footer>
    </div>
  );
}
