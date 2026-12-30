import { motion } from "framer-motion";

const SectionHeader = ({
  eyebrow,
  title,
  description,
  className = "",
  rightSlot = null,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col justify-between gap-4 md:flex-row md:items-end ${className}`}
    >
      <div className="max-w-[760px]">
        {eyebrow && (
          <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.03em] text-ink">
          {title}
        </h2>
        {description && (
          <p className="mt-3.5 max-w-[62ch] text-[16px] leading-[1.65] text-muted md:text-[18px]">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
};

export default SectionHeader;
