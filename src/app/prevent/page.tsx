import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function PreventPage() {
  return (
    <>
      <SiteHeader dark />
      <main className="prevent-page">
        <section className="page-hero prevent-hero">
          <div className="prevent-scene" aria-hidden="true">
            <div className="prevent-water" />
            <span className="prevent-light" />
          </div>
          <p className="section-label">01 / Prevent</p>
          <h1>PREVENT.</h1>
          <p className="page-lead">Understand yourself before things become overwhelming.</p>
          <div className="prevent-meta" aria-hidden="true">
            <span>01 / NOTICE</span>
            <span>02 / PAUSE</span>
            <span>03 / REACH</span>
          </div>
        </section>
        <section className="feature-band">
          {[
            ["01", "Notice", "Build emotional awareness and recognise what your days are asking of you."],
            ["02", "Pause", "Try small habits that create balance, rest and room to reflect."],
            ["03", "Reach", "Learn the signals that mean support could help, and who you can ask."],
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
