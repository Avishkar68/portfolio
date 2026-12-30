import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";
import { milestones } from "../../Data/portfolioData";

const Recognition = () => {
  return (
    <section id="recognition" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Milestones"
          title="RECOGNITION & MILESTONES."
          description="Selected hackathon builds and competitive engineering milestones."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {milestones.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col rounded-sm border border-border bg-surface/60 p-5"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span className="text-subtle">{item.date}</span>
                <span
                  className={
                    item.recognition.includes("Runner")
                      ? "rounded-sm border border-accent/40 px-2 py-0.5 text-accent"
                      : "rounded-sm border border-border px-2 py-0.5 text-muted"
                  }
                >
                  {item.recognition}
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold text-ink">
                {item.event}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{item.organizer}</p>

              <p className="mt-3 text-xs leading-relaxed text-muted">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recognition;
