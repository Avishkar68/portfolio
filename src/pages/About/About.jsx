import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiAward, FiCode, FiUserCheck, FiExternalLink } from "react-icons/fi";
import logo from "../../assets/logoak.png";
import SectionHeader from "../../components/SectionHeader";
import TechDock from "../../components/TechDock";
import {
  aboutContent,
  experiences,
  milestones,
  siteConfig,
  techCategories,
} from "../../Data/portfolioData";

const About = () => {
  const [techOpen, setTechOpen] = useState(false);
  const [recognitionOpen, setRecognitionOpen] = useState(false);

  return (
    <section id="about" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="About &amp; Background"
          title="A little about me."
          description="Who I am, how I approach product building, and why clients trust me with their technology."
        />

        {/* Bio & Portrait Frame */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          {/* Professional Portrait Frame / Space for Photo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            {aboutContent.photo ? (
              <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-sm border border-border bg-[#080808] shadow-lg">
                <img
                  src={aboutContent.photo}
                  alt={siteConfig.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent" />
              </div>
            ) : (
              <div
                aria-label="Portrait photograph space for Avishkar Kakade"
                className="flex aspect-[4/5] w-full max-w-[360px] flex-col justify-between rounded-sm border border-border bg-surface/80 p-7 shadow-sm"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  <span>Professional</span>
                  <span>Photograph</span>
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-bg/80">
                    <img
                      src={logo}
                      alt="Avishkar Kakade logo monogram"
                      className="h-8 w-auto opacity-75"
                    />
                  </div>
                  <p className="mt-5 text-base font-semibold text-ink">
                    {siteConfig.name}
                  </p>
                  <p className="mt-1 text-xs text-subtle">
                    Independent Product Builder
                  </p>
                </div>

                <div className="border-t border-border/80 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                  {siteConfig.location}
                </div>
              </div>
            )}
          </motion.div>

          {/* Conversational Bio Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 md:col-span-8"
          >
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-xl font-medium leading-[1.5] tracking-[-0.015em] text-ink md:text-2xl"
                    : index === aboutContent.paragraphs.length - 1
                    ? "rounded-sm border border-accent/30 bg-accent/5 p-4 text-[16px] font-medium leading-relaxed text-ink md:text-[17px]"
                    : "text-[16px] leading-[1.75] text-muted md:text-[17px]"
                }
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <div className="flex items-center gap-3 text-sm text-subtle">
                <FiUserCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Direct communication · No agency layers · Accountable delivery</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Professional Experience Timeline */}
        <div className="mt-16 border-t border-border/80 pt-14">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
              Professional Experience
            </h3>
            <span className="text-xs text-subtle">Verified History</span>
          </div>

          <div className="divide-y divide-border rounded-sm border border-border bg-surface/60">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-8 md:p-8"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs font-semibold text-ink">
                    {exp.duration}
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-medium text-subtle">
                    {exp.type}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold text-ink md:text-xl">
                      {exp.role}
                    </h4>
                    {exp.liveUrl ? (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        {exp.company}
                        <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-xs font-medium text-accent">
                        {exp.company}
                      </p>
                    )}
                  </div>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {exp.summary}
                  </p>

                  {exp.details && exp.details.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-subtle">
                      {exp.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Expandable Sections for Technical Skills & Recognition */}
        <div className="mt-12 flex flex-col gap-5">
          {/* Accordion 1: My Technical Skills */}
          <div className="rounded-sm border border-border bg-surface/70 p-6 transition-all duration-200 md:p-7">
            <button
              type="button"
              onClick={() => setTechOpen((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
              aria-expanded={techOpen}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-bg text-accent">
                  <FiCode className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-base font-bold text-ink md:text-lg">
                    My Technical Skills
                  </h4>
                  <p className="text-xs text-muted md:text-sm">
                    Full-stack technologies, databases and tools I build with
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-border/80 bg-bg text-subtle">
                {techOpen ? (
                  <FiChevronUp className="h-4 w-4" />
                ) : (
                  <FiChevronDown className="h-4 w-4" />
                )}
              </span>
            </button>

            <AnimatePresence>
              {techOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 divide-y divide-border/70 border-t border-border pt-2">
                    {techCategories.map((cat) => (
                      <div
                        key={cat.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <span className="text-sm font-semibold text-ink">
                            {cat.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-subtle">
                            {cat.description}
                          </span>
                        </div>
                        <TechDock items={cat.items} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 2: Recognition & Achievements */}
          <div className="rounded-sm border border-border bg-surface/70 p-6 transition-all duration-200 md:p-7">
            <button
              type="button"
              onClick={() => setRecognitionOpen((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
              aria-expanded={recognitionOpen}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-bg text-accent">
                  <FiAward className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-base font-bold text-ink md:text-lg">
                    Recognition &amp; Achievements
                  </h4>
                  <p className="text-xs text-muted md:text-sm">
                    Hackathons, awards and verified project milestones
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-border/80 bg-bg text-subtle">
                {recognitionOpen ? (
                  <FiChevronUp className="h-4 w-4" />
                ) : (
                  <FiChevronDown className="h-4 w-4" />
                )}
              </span>
            </button>

            <AnimatePresence>
              {recognitionOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 md:grid-cols-3">
                    {milestones.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-sm border border-border/80 bg-bg/60 p-5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-accent">
                            {m.recognition} · {m.event}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-subtle">{m.date}</p>
                        <p className="mt-2 text-sm font-semibold text-ink">
                          Project: {m.project}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {m.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
