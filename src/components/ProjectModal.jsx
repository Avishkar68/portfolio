import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiX } from "react-icons/fi";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-border bg-bg"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-bg/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <span>{project.category}</span>
                {(project.status || project.badge) && (
                  <span className="border border-border px-2 py-0.5 text-[10px] text-ink">
                    {project.status || project.badge}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-border text-ink transition-colors hover:border-ink"
                aria-label="Close project details"
              >
                <FiX className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              <h3
                id="project-modal-title"
                className="text-3xl font-bold tracking-[-0.03em] text-ink md:text-4xl"
              >
                {project.name}
              </h3>

              {project.image && (
                <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-border bg-surface">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 text-sm leading-relaxed sm:grid-cols-2">
                {project.problem && (
                  <div>
                    <dt className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      Problem / Context
                    </dt>
                    <dd className="text-muted">{project.problem}</dd>
                  </div>
                )}
                {project.solution && (
                  <div>
                    <dt className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      Solution
                    </dt>
                    <dd className="text-ink/90">{project.solution}</dd>
                  </div>
                )}
                {project.role && (
                  <div className="sm:col-span-2">
                    <dt className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      Role &amp; Contribution
                    </dt>
                    <dd className="text-muted">{project.role}</dd>
                  </div>
                )}
              </dl>

              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.highlights.map((item) => (
                    <span
                      key={item}
                      className="border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-bg transition-colors hover:border-accent hover:bg-accent"
                  >
                    {project.liveLabel || "Open Live Site"}
                    <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
