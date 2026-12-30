import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";
import { processSteps } from "../../Data/portfolioData";

const Process = () => {
  return (
    <section id="process" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Process"
          title="Working with me is simple."
          description="A clear, predictable workflow so you always know what we're building and when it will be ready."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-sm border border-border bg-surface/70 p-7 md:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <span className="font-mono text-sm font-semibold text-accent">
                    {step.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    Step 0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-2">
                <span className="inline-block h-1 w-8 rounded-full bg-border" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
