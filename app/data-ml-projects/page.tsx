import Link from "next/link";
import Header from "@/components/Header";
import Image from "next/image";

type Project = {
  title: string;
  slug: string;
  shortDesc: string;
  image?: string;
  tags: string[];
};

const projects: Project[] = [
  {
    slug: "enrollment-intelligence",
    title: "Student Enrollment Intelligence",
    shortDesc: "Predict student outcomes across 4,424 university records.",
    image: "/images/PowerBI Dashboard Screenshot.png",
    tags: ["ETL", "PostgreSQL", "Random Forest", "FastAPI", "Python", "PowerBI"],
  },
  {
    slug: "chatbot-cost-knn",
    title: "Predicting Chatbot Conversation Cost",
    shortDesc: "Estimate conversation cost from early chatbot interaction signals.",
    image: "/images/chatbot_knn.png",
    tags: ["KNN", "Python", "Regression"],
  },
  {
    slug: "chatbot-satisfaction-classification",
    title: "Predicting Chatbot Conversation Success",
    shortDesc: "Compare classification models to predict conversation success.",
    image: "/images/classification.png",
    tags: ["Classification", "Logistic Regression", "scikit-learn"],
  },
  {
    slug: "ai-knowledge-base-optimization",
    title: "AI Knowledge Base Optimization",
    shortDesc: "Predict knowledge base query success and identify retrieval gaps.",
    image: "/images/knowledge_optimization.png",
    tags: ["Random Forest", "Feature Importance", "Python"],
  },
  {
    slug: "global-homicide-analysis-ml",
    title: "Global Homicide Rate Analysis & Forecasting",
    shortDesc: "Analyze country-level trends through clustering and forecasting.",
    image: "/images/homicide-analysis-ML.png",
    tags: ["Clustering", "Classification", "Regression", "Time Series", "Python"],
  },
  {
    slug: "nyc-collision-injury-prediction",
    title: "Predicting Injury Outcomes in NYC Motor Vehicle Collisions",
    shortDesc: "Predict injury outcomes using 44,879 NYC collision records.",
    image: "/images/ny-collisions-injury-prediction.webp",
    tags: ["Random Forest", "Logistic Regression", "KNN", "Decision Tree", "Python"],
  },
];

export default function DataPipelinesPage() {
  return (
    <div className="portfolio directory-page">
      <Header />
      <main className="shell directory-shell">
        <section className="subhero">
          <Link href="/#work" className="back">← Selected work</Link>
          <p className="eyebrow">Machine learning</p>
          <h1>Data &amp; ML projects</h1>
          <p className="lead">Classification, prediction, modelling and analytical notebooks.</p>
        </section>
        <section className="directory-grid" aria-label="Machine learning projects">
          {projects.map((project,i) => (
            <article key={project.slug} className={"projectcard directory-card accent-"+["blue","violet","cyan","pink"][i%4]}>
              {project.image && (
                <div className="projectvisual imagevisual directory-visual">
                  <Image src={project.image} alt={project.title+" visualization"} width={1200} height={700} sizes="(max-width: 660px) 90vw, 550px" />
                </div>
              )}
              <div className="cardbody">
                <h3>{project.title}</h3>
                <p>{project.shortDesc}</p>
                <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                <Link href={"/data-ml-projects/"+project.slug} className="textlink">View project →</Link>
              </div>
            </article>
          ))}
        </section>
        <div className="actions"><Link href="/#work" className="textlink">← Back to selected work</Link></div>
      </main>
      <footer className="footer"><div className="shell footerinner"><span>© 2026 Atleen Jose</span><a href="https://github.com/atleenjose">GitHub</a></div></footer>
    </div>
  );
}
