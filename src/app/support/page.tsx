"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <SiteHeader dark />
      <main className="support-page">
        <section className="page-hero support-hero support-immersive">
          <div className="discover-art support-art" aria-hidden="true">
            <span className="discover-form discover-form-left" />
            <span className="discover-form discover-form-right" />
            <span className="discover-shard discover-shard-one" />
            <span className="discover-shard discover-shard-two" />
            <span className="discover-shard discover-shard-three" />
          </div>
          <p className="section-label">04 / SUPPORT</p>
          <h1>SUPPORT</h1>
          <p className="page-lead">You deserve to be heard.</p>
          <div className="support-actions">
            <a href="#contact" className="button button-dark">Talk to someone <ArrowRight size={18} /></a>
            <a href="#understand" className="button button-outline">I want to understand</a>
          </div>
          <span className="support-side-label support-side-left">Talk</span>
          <span className="support-side-label support-side-right">Understand</span>
          <div className="support-meta" aria-hidden="true">
            <span>01 / TALK</span>
            <span>02 / UNDERSTAND</span>
            <span>03 / REACH OUT</span>
          </div>
        </section>

        <section className="support-grid" id="contact">
          <form
            className="support-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <h2>Ask for a conversation</h2>
            <p>For a real conversation with a school counsellor, submit this request. Do not include urgent or highly sensitive details.</p>
            <label htmlFor="contact">How would you prefer to connect?</label>
            <select id="contact" name="contact">
              <option>In person</option>
              <option>Private message</option>
              <option>Phone call</option>
              <option>I’m not sure</option>
            </select>
            <label htmlFor="message">What would you like them to know? <span>(optional)</span></label>
            <textarea id="message" name="message" placeholder="A few words is enough." />
            <button type="submit" className="button">Submit request <ArrowRight size={18} /></button>
            {submitted && (
              <div className="confirmation" role="status">
                <strong>Request received.</strong>
                <br />A response will depend on school staff availability. If you need immediate help, speak to a trusted adult now.
              </div>
            )}
          </form>

          <div className="support-info" id="understand">
            <h2>You can start here</h2>
            <ul>
              <li><span>01</span><div><strong>The first step</strong><p>Seeking support is a meaningful and normal step.</p></div></li>
              <li><span>02</span><div><strong>Talk it out</strong><p>Use a few words or a sentence to start expressing what is happening.</p></div></li>
              <li><span>03</span><div><strong>Understand your feelings</strong><p>Feelings can be information, even when they are difficult.</p></div></li>
              <li><span>04</span><div><strong>Ready to reach out</strong><p>Choose a trusted adult and decide what would make talking easier.</p></div></li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
