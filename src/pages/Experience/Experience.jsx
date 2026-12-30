import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";
import { experiences } from "../../Data/portfolioData";

const Experience = () => {
  return (
    <section id="experience" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Background"
          title="EXPERIENCE."
          description="Roles spanning startup co-founding, product engineering, team coordination, and independent client delivery."
        />

        <div className="mt-10 overflow-hidden rounded-sm border border-border bg-surface/50">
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
              className="grid grid-cols-1 gap-4 border-b border-border p-6 last:border-b-0 md:grid-cols-12 md:gap-8 md:p-7"
            >
              {/* Date & Type */}
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                  {exp.duration}
                </p>
                <span className="mt-2 inline-block rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {exp.type}
                </span>
              </div>

              {/* Role & Details */}
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-ink md:text-xl">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-medium text-muted md:text-[13px]">
                    {exp.company}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  {exp.summary}
                </p>

                {exp.details && exp.details.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-muted">
                    {exp.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
