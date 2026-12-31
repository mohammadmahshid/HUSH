import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="simple-page">
        <p className="section-label">My space</p>
        <h1>Welcome in.</h1>
        <div className="pillars" style={{ marginTop: 40 }}>
          {["Prevent", "Connect", "Discover", "Support"].map((pillar) => (
            <Link href={`/${pillar.toLowerCase()}`} className="pillar" key={pillar} style={{ minHeight: 260 }}>
              <div className="pillar-meta"><span>Entry</span><ArrowRight size={20} /></div>
              <h3 style={{ fontSize: 58 }}>{pillar}</h3>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
