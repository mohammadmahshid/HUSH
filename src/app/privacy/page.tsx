import { SiteHeader } from "@/components/site-header";

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="simple-page">
        <p className="section-label">Privacy</p>
        <h1>Small data. Clear boundaries.</h1>
        <div className="simple-grid">
          <article>
            <h2>Journal entries</h2>
            <p>Personal reflections stay local to this prototype and are not automatically shared with teachers, counsellors or administrators.</p>
          </article>
          <article>
            <h2>Before real use</h2>
            <p>Any real school deployment requires approved safeguarding, role-based access, privacy review and appropriate consent processes.</p>
          </article>
        </div>
      </main>
    </>
  );
}
