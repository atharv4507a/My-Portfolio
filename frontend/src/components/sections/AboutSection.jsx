import { motion } from 'framer-motion';
import { Code2, Database, Layers, Server } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Modern Interfaces',
    detail: 'Responsive, accessible UI architecture with React.js and Tailwind CSS.',
  },
  {
    icon: Server,
    title: 'API Integration',
    detail: 'RESTful backend services powered by Node.js and Express.js.',
  },
  {
    icon: Database,
    title: 'Data Modeling',
    detail: 'Structured persistence with MongoDB, MySQL, and SQLite.',
  },
  {
    icon: Layers,
    title: 'Management Systems',
    detail: 'Practical inventory, billing, trip, and operations workflows.',
  },
];

const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Me"
              title={
                <>
                  Engineering <span className="text-gradient">scalable systems</span> with
                  clean design
                </>
              }
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-panel mt-8 rounded-3xl p-6 sm:p-8"
            >
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                {profile?.about}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 text-sm dark:border-white/10 sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </span>
                  <span className="mt-1 block font-medium text-slate-900 dark:text-white">
                    {profile?.location || 'Maharashtra, India'}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </span>
                  <a
                    href={`mailto:${profile?.email}`}
                    className="mt-1 block font-medium text-violet-600 hover:underline dark:text-violet-300"
                  >
                    {profile?.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:pt-12">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card group rounded-2xl p-6 transition-all hover:border-violet-500/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-500 transition-transform duration-300 group-hover:scale-110 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
