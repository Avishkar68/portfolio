import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const ConceptCard = ({ project, index, onOpenDetails }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: (index % 3) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface transition-colors hover:border-border-strong"
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg"
        aria-label={`Open live demo for ${project.name}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} concept screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              <span>{project.placeholderDomain || project.category}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent/80" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-ink">
                {project.name}
              </p>
              <p className="mt-1 text-[11px] text-subtle">
                Live demo available — screenshot pending
              </p>
            </div>
          </div>
        )}
      </a>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
          <span className="truncate text-muted">{project.category}</span>
          <span className="shrink-0 rounded-sm border border-border px-1.5 py-0.5 text-[9px] text-subtle">
            {project.badge}
          </span>
        </div>

        <h4 className="mt-2.5 text-[15px] font-semibold leading-snug text-ink">
          {project.name}
        </h4>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted">
          {project.solution}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="text-muted transition-colors hover:text-ink"
          >
            Details
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
          >
            Live Demo
            <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ConceptCard;
