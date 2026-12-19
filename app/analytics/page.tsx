import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";

const dashboards = [
  {
    slug: "enrollment-intelligence",
    title: "Student Enrollment Intelligence",
    summary: "Understand enrollment trends and predict student outcomes.",
    category: "Power BI · Education analytics",
    metric: "4,424",
    label: "Student records",
    image: "/images/PowerBI Dashboard Screenshot.png",
    link: "",
    theme: "cyan",
  },
  {
    slug: "sales-quantity",
    title: "Sales Quantity Analysis",
    summary: "Compare sales patterns, seasonality and year over year performance.",
    category: "Tableau · Sales analytics",
    metric: "2022 / 2023",
    label: "Two years of sales data",
    image: "",
    link: "https://public.tableau.com/app/profile/atleen.jose/viz/SalesQuantity20222023Analysis/Dashboard1#1",
    theme: "blue",
  },
  {
    slug: "chatbot-analytics",
    title: "AI Model Performance",
    summary: "Explore AI spend, token usage and model performance.",
    category: "Tableau · AI analytics",
    metric: "500 sessions",
    label: "18 countries · 3 user tiers",
    image: "",
    link: "https://public.tableau.com/views/Advancedchartsmockdata/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    theme: "violet",
  },
  {
    slug: "credit-card-retention",
    title: "Credit Card Customer Retention",
    summary: "Identify the behavioural and demographic factors associated with churn.",
    category: "Tableau · Customer analytics",
    metric: "Retention",
    label: "Customer segments and attrition",
    image: "",
    link: "https://public.tableau.com/app/profile/atleen.jose/viz/CreditCardRetentionAnalysis/Dashboard1#1",
    theme: "pink",
  },
];

export default function AnalyticsPage() {
  return (
    <div className="portfolio directory-page">
      <Header />
      <main className="shell directory-shell">
        <section className="subhero">
          <Link href="/#work" className="back">← Selected work</Link>
          <p className="eyebrow">Business intelligence</p>
          <h1>Analytics dashboards</h1>
          <p className="lead">Interactive reporting, business insights and predictive analytics.</p>
        </section>
        <section className="directory-grid" aria-label="Dashboards">
          {dashboards.map(dashboard => (
            <article key={dashboard.slug} className={"projectcard directory-card accent-"+dashboard.theme}>
              <div className={"projectvisual directory-visual visual-"+dashboard.theme+(dashboard.image?" imagevisual":"")}>
                {dashboard.image ? (
                  <Image src={dashboard.image} alt="Student enrollment intelligence dashboard" width={2894} height={1646}/>
                ) : (
                  <div className="directory-metric">
                    <div className="visualtitle">{dashboard.category}</div>
                    <div className="bigmetric">{dashboard.metric}</div>
                    <p>{dashboard.label}</p>
                    {dashboard.slug === "sales-quantity" && <div className="agentflow"><span>2022</span><span>Compare</span><span>2023</span></div>}
                    {dashboard.slug === "chatbot-analytics" && <div className="agentflow"><span>GPT-4</span><span>Claude 3</span><span>Gemini Pro</span></div>}
                    {dashboard.slug === "credit-card-retention" && <div className="agentflow"><span>Profile</span><span>Compare</span><span>Retain</span></div>}
                  </div>
                )}
              </div>
              <div className="cardbody">
                <p className="eyebrow">{dashboard.category}</p>
                <h3>{dashboard.title}</h3>
                <p>{dashboard.summary}</p>
                <div className="directory-actions">
                  <Link href={"/analytics/"+dashboard.slug} className="btn primary">View dashboard →</Link>
                  {dashboard.link && <a href={dashboard.link} target="_blank" rel="noopener noreferrer" className="btn">Tableau →</a>}
                </div>
              </div>
            </article>
          ))}
        </section>
        <div className="actions"><Link href="/#work" className="textlink">← Back to selected work</Link></div>
      </main>
      <footer className="footer"><div className="shell footerinner"><span>© 2026 Atleen Jose</span><a href="https://public.tableau.com/app/profile/atleen.jose/vizzes">Tableau Public</a></div></footer>
    </div>
  );
}
