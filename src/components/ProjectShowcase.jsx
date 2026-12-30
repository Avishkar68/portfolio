import { motion } from "framer-motion";
import { FiArrowUpRight, FiInfo } from "react-icons/fi";

const CompactVisualHeader = ({ name, category, meta }) => (
  <div className="relative flex aspect-[16/8] w-full flex-col justify-between overflow-hidden border-b border-border bg-bg p-5">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          "linear-gradient(to right, #F5F5F5 1px, transparent 1px), linear-gradient(to bottom, #F5F5F5 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    />
    <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
      <span className="truncate">{meta?.domain || category}</span>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
    </div>
    <div className="relative flex items-end justify-between gap-4">
      <div>
        <p className="text-xl font-bold tracking-[-0.025em] text-ink md:text-2xl">
          {name}
        </p>
        <p className="mt-0.5 text-xs text-muted">{category}</p>
      </div>
      <span className="select-none text-4xl font-bold leading-none tracking-[-0.06em] text-ink/[0.12]">
        {meta?.monogram || name.slice(0, 2).toUpperCase()}
      </span>
    </div>
  </div>
);

const ProjectShowcase = ({
  project,
  layout = "card",
  onOpenDetails,
}) => {
  if (layout === "horizontal") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 overflow-hidden rounded-sm border border-border bg-surface md:grid-cols-12"
      >
        <div className="flex flex-col md:col-span-5 md:justify-center md:border-r md:border-border md:bg-bg">
          {project.image ? (
            <div className="aspect-[16/9] w-full overflow-hidden bg-bg">
              <img
                src={project.image}
                alt={`${project.name} — ${project.category}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          ) : (
            <div className="flex h-full min-h-[190px] flex-col justify-between bg-bg p-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                <span>{project.placeholderMeta?.domain || project.category}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              </div>
              <div className="my-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-2xl font-bold tracking-[-0.025em] text-ink">
                    {project.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">{project.category}</p>
                </div>
                <span className="select-none text-5xl font-bold leading-none tracking-[-0.06em] text-ink/[0.1]">
                  {project.placeholderMeta?.monogram || "SG"}
                </span>
              </div>
              <p className="border-t border-border pt-3 text-[11px] text-subtle">
                {project.placeholderMeta?.caption}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="text-subtle">{project.category}</span>
              {project.status && (
                <span className="rounded-sm border border-border-strong px-2 py-0.5 text-ink">
                  {project.status}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
              {project.name}
            </h3>

            <dl className="mt-4 grid grid-cols-1 gap-4 text-[13px] leading-relaxed sm:grid-cols-2">
              <div>
                <dt className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  Context
                </dt>
                <dd className="text-muted">{project.problem}</dd>
              </div>
              <div>
                <dt className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  Solution
                </dt>
                <dd className="text-ink/90">{project.solution}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-muted">
              <span className="font-mono uppercase tracking-[0.12em] text-subtle">
                My Role:{" "}
              </span>
              {project.role}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2 text-xs"
              >
                {project.liveLabel || "Visit Website"}
                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="btn-secondary py-2 text-xs"
            >
              <FiInfo className="h-3.5 w-3.5" aria-hidden="true" />
              Details
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface transition-colors hover:border-border-strong"
    >
      {project.image ? (
        <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg">
          <img
            src={project.image}
            alt={`${project.name} — ${project.category}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>
      ) : (
        <CompactVisualHeader
          name={project.name}
          category={project.category}
          meta={project.placeholderMeta}
        />
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="text-subtle">{project.index} · {project.category}</span>
          {project.status && (
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong px-2 py-0.5 text-ink">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              {project.status}
            </span>
          )}
        </div>

        {project.image && (
          <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
            {project.name}
          </h3>
        )}

        <dl className="mt-4 flex-1 space-y-3 text-[13px] leading-relaxed">
          <div>
            <dt className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              Problem
            </dt>
            <dd className="text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              Solution
            </dt>
            <dd className="text-ink/90">{project.solution}</dd>
          </div>
          <div>
            <dt className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              My Role
            </dt>
            <dd className="text-muted">{project.role}</dd>
          </div>
        </dl>

        {project.highlights && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2 text-xs"
            >
              {project.liveLabel || "Visit Live"}
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="btn-secondary py-2 text-xs"
          >
            <FiInfo className="h-3.5 w-3.5" aria-hidden="true" />
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectShowcase;
