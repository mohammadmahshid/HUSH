import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HushVisual } from "@/components/hush-visual";
import { SiteHeader } from "@/components/site-header";
import { ExperienceGallery } from "@/components/experience-gallery";
import { ClosingPondRipple } from "@/components/closing-pond-ripple";

export default function Home() {
  return (
    <>
      <SiteHeader hideBrand dark />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Helping Unheard Students Heal</p>
            <h1>HUSH<span className="hero-period" aria-hidden="true">.</span></h1>
          </div>
          <HushVisual />
          <div className="hero-bottom">
            <p>A little more room to be <strong>yourself.</strong><br />A place where every student belongs.</p>
            <Link href="/discover" className="hero-cta">Explore HUSH <ArrowRight size={18} /></Link>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01 / THE BEGINNING</span>
            <span>PREVENT · CONNECT · DISCOVER · SUPPORT</span>
          </div>
          <Link href="#more" className="scroll-cue" aria-label="Scroll to introduction"><ArrowDown size={18} /></Link>
        </section>

        <section className="intro" id="more">
          <div className="intro-heading">
            <p className="section-label">About HUSH</p>
            <h2>Built by students. <em>For students.</em></h2>
            <p className="intro-copy">
              HUSH is a proposed student wellbeing initiative by Team 5core for government-school students in
              Tumakuru, Pavagada and Koratagere. It brings everyday growth, connection and discovery together
              with a clear path to human support.
            </p>
          </div>
          <div className="intro-stories">
            <article className="intro-story">
              <span className="intro-story-number">— 01</span>
              <h3>A place for everyday wellbeing</h3>
              <p>Pause, understand yourself, find your people and explore what makes you curious—at your own pace.</p>
            </article>
            <article className="intro-story">
              <span className="intro-story-number">— 02</span>
              <h3>Support that stays human</h3>
              <p>HUSH can help students find a trusted adult or approved school counsellor. It is not a diagnosis or therapy platform.</p>
            </article>
            <article className="intro-story">
              <span className="intro-story-number">— 03</span>
              <h3>Designed for local school communities</h3>
              <p>The proposal is focused on government-school students in Tumakuru, Pavagada and Koratagere.</p>
            </article>
          </div>
        </section>

        <ExperienceGallery />

        <section className="closing">
          <ClosingPondRipple />
          <h2>Every student<br />deserves to <em>be heard.</em></h2>
          <Link href="/support" className="closing-link">Start talking <ArrowRight size={20} /></Link>
          <nav className="closing-nav" aria-label="Site information">
            <Link href="/privacy">Privacy</Link>
            <Link href="/about">About</Link>
          </nav>
        </section>
      </main>
    </>
  );
}
