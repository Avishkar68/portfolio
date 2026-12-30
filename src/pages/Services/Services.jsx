import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiRefreshCw,
  FiUsers,
} from "react-icons/fi";
import SectionHeader from "../../components/SectionHeader";
import { services } from "../../Data/portfolioData";

const ICONS = {
  globe: FiGlobe,
  layers: FiLayers,
  workflow: FiRefreshCw,
  sparkles: FiCpu,
  handshake: FiUsers,
};

const Services = ({ onSelectProjectType }) => {
  const handleSelect = (projectType) => {
    if (onSelectProjectType && projectType) {
      onSelectProjectType(projectType);
    }
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Services"
          title="How can I help you?"
          description="Tell me what you need. I'll help you figure out how to build it."
        />

        {/* Spacious, Benefit-Led Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon] || FiLayers;
            // First 4 span 6 columns (2 per row on desktop), 5th spans full width
            const colSpan = index === 4 ? "lg:col-span-12" : "lg:col-span-6";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between rounded-sm border border-border bg-surface/70 p-7 transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated md:p-8 ${colSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-bg text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-[15px] leading-relaxed text-muted md:text-[16px]">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-border/80 pt-4">
                    <p className="text-xs font-medium text-subtle">
                      <span className="font-semibold text-ink/80">Examples: </span>
                      {service.examples}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelect(service.projectType)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent group-hover:text-accent"
                  >
                    Discuss this solution
                    <FiArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
