import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "../../components/SectionHeader";
import { audiences } from "../../Data/portfolioData";

const Audience = ({ onSelectProjectType }) => {
  const handleCtaClick = (projectType) => {
    if (onSelectProjectType && projectType) {
      onSelectProjectType(projectType);
    }
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="who-i-work-with" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Collaboration"
          title="Let's build something together."
          description="Whether you run an established business, lead an agency, or are building a new product from scratch."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {audiences.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-sm border border-border bg-surface/70 p-7 transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated md:p-8"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-ink md:text-[26px]">
                  {item.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-[16px]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 border-t border-border/80 pt-5">
                <button
                  type="button"
                  onClick={() => handleCtaClick(item.projectType)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent group-hover:text-accent"
                >
                  {item.cta}
                  <FiArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
