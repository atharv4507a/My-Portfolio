import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from '../SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = ({ experiences = [] }) => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [experiences.length]);

  return (
    <section id="experience" ref={containerRef} className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title={
            <>
              Work <span className="text-gradient">Experience</span>
            </>
          }
          subtitle="Hands-on engineering roles building business applications, APIs, and production modules."
        />

        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Animated timeline vertical rail */}
          <div className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-slate-200 dark:bg-white/10 sm:left-4" />
          <div
            ref={lineRef}
            style={{ transformOrigin: 'top center' }}
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-gradient-to-b from-violet-500 via-indigo-500 to-cyan-400 sm:left-4"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp._id || `${exp.role}-${exp.duration}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node dot */}
                <span className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-white shadow-glow dark:bg-[#05050b] sm:-left-[31px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                </span>

                <div className="glass-card rounded-3xl p-6 transition-all hover:border-violet-500/40 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-300">
                        <Briefcase className="h-3 w-3" />
                        {exp.employmentType || 'Role'}
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        <span>{exp.company}</span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <MapPin className="h-3.5 w-3.5 text-violet-500" />
                            {exp.location}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200/80 bg-slate-100/80 px-3.5 py-2 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      {exp.duration}
                    </div>
                  </div>

                  {exp.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/70 pt-5 dark:border-white/10">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
