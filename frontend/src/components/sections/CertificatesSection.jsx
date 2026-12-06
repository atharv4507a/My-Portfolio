import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const CertificatesSection = ({ certificates = [] }) => {
  return (
    <section id="certificates" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title={
            <>
              Certifications &amp; <span className="text-gradient">Learning</span>
            </>
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert._id || `${cert.title}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-all hover:border-blue-500/40 sm:p-8"
            >
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-blue-600/15 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 text-blue-500 dark:text-blue-300">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {cert.issuer}
                  </p>
                  {cert.date && (
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.date}
                    </p>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
