"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const experiences = [
  {
    number: "01",
    name: "Prevent",
    slug: "prevent",
    word: "PREVENT",
    line: "Understand yourself before things become overwhelming.",
    label: "Small steps. More room to breathe.",
  },
  {
    number: "02",
    name: "Connect",
    slug: "connect",
    word: "CONNECT",
    line: "You don't have to figure everything out alone.",
    label: "Good things grow between us.",
  },
  {
    number: "03",
    name: "Discover",
    slug: "discover",
    word: "DISCOVER",
    line: "There is more to you than you know.",
    label: "Follow what makes you curious.",
  },
  {
    number: "04",
    name: "Support",
    slug: "support",
    word: "SUPPORT",
    line: "You deserve to be heard.",
    label: "A human connection, when you need one.",
  },
];

export function ExperienceGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="experience-gallery" aria-labelledby="experience-heading">
      <div className="experience-heading">
        <p className="section-label">02 / Find your way</p>
        <h2 id="experience-heading">A little space<br />to <em>be more you.</em></h2>
        <p>Four ways into HUSH. Start wherever you are.</p>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <motion.article
            className={`experience-item art-${experience.slug}`}
            key={experience.slug}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/${experience.slug}`}
              className="experience-link"
              aria-label={`${experience.name}: ${experience.line}`}
            >
              <div className="experience-art" aria-hidden="true">
                <span className="art-word">{experience.word}</span>
                <span className="art-topline">{experience.name.toUpperCase()}</span>
                <span className="art-number">{experience.number} / 04</span>
                <div className="art-object">
                  <span className="art-object-back" />
                  <span className="art-object-mid" />
                  <span className="art-object-front" />
                  <span className="art-object-point" />
                </div>
                <span className="art-caption">{experience.label}</span>
                <span className="art-open"><ArrowUpRight size={20} /></span>
              </div>
              <div className="experience-copy">
                <div>
                  <p>{experience.number} / {experience.name}</p>
                  <h3>{experience.line}</h3>
                </div>
                <span className="experience-arrow"><ArrowUpRight size={23} /></span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
