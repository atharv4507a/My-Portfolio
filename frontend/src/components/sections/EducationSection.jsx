import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const EducationSection = ({ education = [] }) => {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title={
            <>
              <span className="text-gradient">Education</span>
            </>
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {education.map((edu, idx) => (
            <motion.div
              key={edu._id || `${edu.degree}-${idx}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card relative overflow-hidden rounded-3xl p-6 transition-all hover:border-violet-500/40 sm:p-8 md:col-span-2 lg:col-span-1"
            >
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-violet-600/15 blur-2xl" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-500 dark:text-violet-300">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/80 px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-violet-500" />
                  {edu.duration}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {edu.degree}
              </h3>
              <p className="mt-2 text-base font-medium text-slate-600 dark:text-slate-300">
                {edu.institution}
              </p>
              {edu.details && (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{edu.details}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
