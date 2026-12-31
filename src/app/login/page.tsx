import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="simple-page">
        <p className="section-label">Student access</p>
        <h1>Enter HUSH.</h1>
        <form className="support-form" style={{ maxWidth: 620, color: "var(--charcoal)", borderColor: "var(--charcoal)" }}>
          <label htmlFor="email">School email</label>
          <input id="email" type="email" placeholder="name@school.edu" style={{ width: "100%", padding: 14, border: "1px solid var(--charcoal)" }} />
          <button className="button" type="button" style={{ marginTop: 18 }}>Continue <ArrowRight size={18} /></button>
        </form>
      </main>
    </>
  );
}
