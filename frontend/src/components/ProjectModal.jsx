import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FolderKanban, Github, X } from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-500 dark:border-white/15 dark:text-slate-300"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-violet-600 dark:text-violet-300">
              <FolderKanban className="h-3.5 w-3.5" />
              {project.category || 'Management System'}
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 pr-10 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            {project.screenshots?.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.screenshots.map((img, i) => (
                  <img
                    key={i}
                    src={resolveAssetUrl(img)}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="aspect-video w-full rounded-2xl border border-white/10 object-cover"
                  />
                ))}
              </div>
            )}

            <div className="mt-6 space-y-4">
              {project.description || project.summary ? (
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  {project.description || project.summary}
                </p>
              ) : (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-100/70 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  Additional project documentation, screenshots, and repository links for{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </span>{' '}
                  will be added once published.
                </div>
              )}

              {project.technologies?.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Technologies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-700 dark:text-violet-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200/80 pt-6 dark:border-white/10">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-white"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
