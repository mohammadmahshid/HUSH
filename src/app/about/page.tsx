import { SiteHeader } from "@/components/site-header";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="simple-page">
        <p className="section-label">About HUSH</p>
        <h1>Every story matters.</h1>
        <div className="simple-grid">
          <article>
            <h2>What HUSH is</h2>
            <p>HUSH is a student well-being platform for growth, connection, discovery and human support. It is not a diagnosis or therapy platform.</p>
          </article>
          <article>
            <h2>How to get help</h2>
            <p>HUSH helps you find a trusted adult or approved school counsellor. It does not replace qualified professional care or human-led safeguarding.</p>
          </article>
        </div>
      </main>
    </>
  );
}
