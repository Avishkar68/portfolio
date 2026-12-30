import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";
import TechDock from "../../components/TechDock";
import { techCategories } from "../../Data/portfolioData";

const Tech = () => {
  return (
    <section id="tech" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Stack"
          title="TOOLS OF MY TRADE."
          description="The technologies behind the products I build."
        />

        <div className="mt-10 overflow-hidden rounded-sm border border-border bg-surface/50">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 items-center gap-4 border-b border-border px-5 py-5 last:border-b-0 md:grid-cols-12 md:gap-6 md:px-7"
            >
              <div className="md:col-span-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] text-accent">
                    {category.index}
                  </span>
                  <h3 className="text-[15px] font-semibold text-ink md:text-base">
                    {category.label}
                  </h3>
                </div>
                <p className="mt-1 pl-6 text-xs text-muted">
                  {category.description}
                </p>
              </div>

              <div className="md:col-span-7 md:flex md:justify-end">
                <TechDock items={category.items} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
