import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function DiscoverPage() {
  return (
    <>
      <SiteHeader dark />
      <main className="discover-page">
        <section className="discover-hero">
          <div className="discover-art" aria-hidden="true">
            <span className="discover-form discover-form-left" />
            <span className="discover-form discover-form-right" />
            <span className="discover-shard discover-shard-one" />
            <span className="discover-shard discover-shard-two" />
            <span className="discover-shard discover-shard-three" />
          </div>
          <p className="section-label">03 / DISCOVER</p>
          <h1>DISCOVER</h1>
          <p className="discover-lead">There is more to you than you know.</p>
          <span className="discover-side-label discover-side-left">Curiosity</span>
          <span className="discover-side-label discover-side-right">Possibility</span>
          <div className="discover-meta" aria-hidden="true">
            <span>01 / INTERESTS</span>
            <span>02 / STRENGTHS</span>
            <span>03 / FUTURE</span>
          </div>
        </section>
        <section className="feature-band">
          {[
            ["01", "Your interests", "Explore the subjects, people and activities that keep you curious."],
            ["02", "Your strengths", "Notice what comes naturally and build confidence in what makes you, you."],
            ["03", "Your future", "Turn ideas into small goals and possibilities worth moving toward."],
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
