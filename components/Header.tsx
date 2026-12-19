import Link from "next/link";

export default function Header({ fixed = true }: { fixed?: boolean }) {
  return (
    <header className={"siteheader"+(fixed?" fixednav":"")}>
      <div className="siteheader-inner">
        <Link href="/" className="siteheader-brand">
          <span className="siteheader-monogram" aria-hidden="true">AJ</span>
          Atleen Jose
        </Link>
        <nav aria-label="Main navigation" className="siteheader-links">
          <Link href="/#work">Work</Link>
          <Link href="/#profile">About</Link>
          <Link href="/credentials">Credentials</Link>
          <Link href="/#contact">Contact</Link>
          <a className="siteheader-resume" href="/Resume_AtleenJose.pdf" target="_blank" rel="noopener noreferrer">Resume →</a>
        </nav>
      </div>
    </header>
  );
}
