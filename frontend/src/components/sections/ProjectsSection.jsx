import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderKanban, Github, Layers } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { resolveAssetUrl } from '../../services/api';

const ProjectCard = ({ project, index, onSelect }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const previewImg = project.screenshots?.length ? resolveAssetUrl(project.screenshots[0]) : '';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      style={{ transformPerspective: 1100 }}
      className="glass-card group relative flex flex-col overflow-hidden rounded-3xl transition-colors hover:border-violet-500/45"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(139, 92, 246, 0.14), transparent 60%)`,
        }}
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-[#12132b] via-[#0c0d1f] to-[#060711] dark:border-white/10">
        {previewImg ? (
          <img
            src={previewImg}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-0 bg-grid-pattern grid-bg opacity-45" />
            <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-violet-600/25 blur-2xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/35 bg-white/5 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <FolderKanban className="h-7 w-7 text-violet-300" />
            </div>
            <p className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300/80">
              {project.category || 'Management System'}
            </p>
          </div>
        )}

        <div className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-md">
          0{index + 1}
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-300">
          {project.title}
        </h3>

        {project.summary && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>
        )}

        {project.technologies?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-700 dark:text-violet-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            <Layers className="h-3.5 w-3.5" />
            Project Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white/70 px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-violet-500/50 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-violet-300"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white/70 px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-blue-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsSection = ({ projects = [], onSelectProject }) => {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title={
            <>
              Selected <span className="text-gradient">Projects</span>
            </>
          }
          subtitle="Real-world management systems built with focus on usability, clean APIs, and structured data."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project._id || project.slug}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
