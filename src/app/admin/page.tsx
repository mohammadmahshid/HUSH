import { SiteHeader } from "@/components/site-header";

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main className="simple-page" style={{ background: "var(--charcoal)", color: "var(--warm)" }}>
        <p className="section-label">Restricted access</p>
        <h1>Support requests.</h1>
        <div className="support-info" style={{ maxWidth: 900 }}>
          <ul>
            <li><span>01</span><div><strong>Received</strong><p>Demo request · Preferred contact: In person</p></div></li>
            <li><span>02</span><div><strong>Under review</strong><p>Demo request · Preferred contact: Private message</p></div></li>
          </ul>
        </div>
      </main>
    </>
  );
}
