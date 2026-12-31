import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function ConnectPage() {
  return (
    <>
      <SiteHeader dark />
      <main className="connect-page">
        <section className="connect-hero">
          <div className="connect-shards" aria-hidden="true">
            <span className="connect-shard shard-one" />
            <span className="connect-shard shard-two" />
            <span className="connect-shard shard-three" />
            <span className="connect-shard shard-four" />
            <span className="connect-shard shard-five" />
            <span className="connect-shard shard-six" />
          </div>
          <p className="section-label">02 / CONNECT</p>
          <h1>CON<br />NECT</h1>
          <p className="connect-lead">You don't have to figure everything out alone.</p>
          <span className="connect-side-label connect-side-left">Speak</span>
          <span className="connect-side-label connect-side-right">Belong</span>
          <div className="connect-meta" aria-hidden="true">
            <span>01 / SPEAK</span>
            <span>02 / BELONG</span>
            <span>03 / ASK</span>
          </div>
        </section>
        <section className="feature-band">
          {[
            ["01", "Speak", "Find words for what you need and practise starting a conversation."],
            ["02", "Belong", "Explore friendship, empathy and healthy ways to stay connected."],
            ["03", "Ask", "Identify trusted adults and plan how to ask someone for support."],
          ].map(([number, title, copy]) => (
            <article className="feature" key={title}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
              <ArrowRight size={20} />
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
