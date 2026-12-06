import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Tools & Deployment'];

const CATEGORY_GRADIENTS = {
  Frontend: 'from-violet-500 to-indigo-500',
  Backend: 'from-blue-500 to-cyan-500',
  Database: 'from-emerald-500 to-teal-500',
  'Tools & Deployment': 'from-fuchsia-500 to-violet-500',
};

const SkillsSection = ({ skills = [] }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  const categoryCounts = useMemo(() => {
    return CATEGORIES.reduce((acc, cat) => {
      acc[cat] = cat === 'All' ? skills.length : skills.filter((s) => s.category === cat).length;
      return acc;
    }, {});
  }, [skills]);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Arsenal"
            title={
              <>
                Tools &amp; <span className="text-gradient">Technologies</span>
              </>
            }
            subtitle="Core languages, frameworks, databases, and developer workflows powering my applications."
          />

          {/* Interactive category filter */}
          <div
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-200/80 bg-white/70 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {cat}
                    <span className="opacity-75">({categoryCounts[cat] || 0})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated skill grid */}
        <motion.div
          layout
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((skill, idx) => {
            const barGradient =
              CATEGORY_GRADIENTS[skill.category] || 'from-violet-500 to-blue-500';
            const level = Math.min(100, Math.max(10, Number(skill.proficiency) || 80));

            return (
              <motion.div
                key={skill._id || skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
                whileHover={{ y: -4 }}
                className="glass-card group rounded-2xl p-5 transition-all hover:border-violet-500/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500 dark:text-violet-300">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {level}%
                  </span>
                </div>

                {/* Animated proficiency bar */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${barGradient}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
