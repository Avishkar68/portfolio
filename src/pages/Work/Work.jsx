import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiChevronDown, FiChevronUp, FiExternalLink } from "react-icons/fi";
import SectionHeader from "../../components/SectionHeader";
import { featuredProjects, secondaryProjects } from "../../Data/portfolioData";

const Work = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="work" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Portfolio"
          title="See what I've built."
          description="Real products, business websites and digital experiences that demonstrate what I can do."
        />

        {/* 6 Featured Strong Projects */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-sm border border-border bg-surface/80 transition-all duration-300 hover:border-border-strong hover:bg-surface-elevated"
            >
              {/* Large Visual Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#0a0a0a]">
                <img
                  src={project.image}
                  alt={`${project.name} interface preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />

                {/* Status / Type Pill */}
                <div className="absolute right-3.5 top-3.5 flex items-center gap-2 rounded-full border border-border/80 bg-bg/90 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="text-ink">{project.badge}</span>
                </div>
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                      {project.category}
                    </span>
                    <span className="text-xs text-subtle">{project.role}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-ink md:text-[26px]">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-muted md:text-[16px]">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-border/80 bg-bg/60 px-2.5 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {project.liveLabel || "View Live Project"}
                      <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-subtle">
                      Currently in development
                    </span>
                  )}

                  <a
                    href="#contact"
                    className="text-xs font-medium text-subtle transition-colors hover:text-ink"
                  >
                    Discuss similar project &rarr;
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Expandable Section for Secondary Work & Concepts */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="btn-secondary px-6 py-3 text-sm"
            aria-expanded={showMore}
          >
            {showMore ? "Hide Additional Projects" : "View More Projects & Experiments"}
            {showMore ? (
              <FiChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FiChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-12 border-t border-border pt-10">
                <p className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-subtle text-center">
                  Additional Concepts &amp; Earlier Explorations
                </p>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {secondaryProjects.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-sm border border-border bg-surface/60 p-5 transition-colors hover:border-border-strong"
                    >
                      <div>
                        {item.image && (
                          <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-bg">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        )}
                        <div className="mt-3.5 flex items-center justify-between text-xs">
                          <span className="font-mono text-accent">
                            {item.category}
                          </span>
                          <span className="text-subtle">{item.badge}</span>
                        </div>
                        <h4 className="mt-2 text-base font-semibold text-ink">
                          {item.name}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-border/80 pt-3">
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink transition-colors hover:text-accent"
                        >
                          View Live Demo
                          <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Work;
