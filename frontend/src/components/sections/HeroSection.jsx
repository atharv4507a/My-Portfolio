import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import HeroCanvas from '../three/HeroCanvas';
import MagneticButton from '../MagneticButton';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../services/api';

const HeroSection = ({ profile }) => {
  const { theme } = useTheme();
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const handleResumeDownload = () => {
    setDownloading(true);
    const base = import.meta.env.VITE_API_URL || '/api';
    const link = document.createElement('a');
    link.href = `${base}/resume`;
    link.setAttribute('download', 'Atharv_Manik_Pawar_Resume.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => setDownloading(false), 700);
  };

  const photoUrl = resolveAssetUrl(profile?.profileImageUrl);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <HeroCanvas isDark={theme === 'dark'} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Introduction & CTAs */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>Full Stack Developer • {profile?.location || 'Maharashtra, India'}</span>
          </div>

          <h1 className="hero-stagger mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[4.15rem]">
            Hi, I&apos;m{' '}
            <span className="text-gradient block sm:inline">
              {profile?.name || 'Atharv Manik Pawar'}
            </span>
          </h1>

          <p className="hero-stagger mt-4 font-display text-xl font-medium text-slate-700 dark:text-slate-200 sm:text-2xl">
            {profile?.role || 'Full Stack Developer'}
          </p>

          <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-lg">
            Building responsive web applications, practical business management systems, and
            scalable API-driven architectures using React.js, Node.js, Express.js, and MongoDB.
          </p>

          {/* Action buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={handleResumeDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:border-violet-500/50 hover:text-violet-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/50 dark:hover:text-violet-300"
            >
              <Download className="h-4 w-4 text-violet-500" />
              {downloading ? 'Preparing PDF...' : 'Download Resume'}
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
            >
              Contact Me
            </MagneticButton>
          </div>

          {/* Quick links bar */}
          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-2 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:hover:text-violet-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-2 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:hover:text-blue-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-2 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:hover:text-violet-300"
              >
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
            )}
          </div>
        </div>

        {/* Right: 3D Tilting Profile Photo Showcase */}
        <div className="hero-stagger flex justify-center lg:col-span-5 lg:justify-end">
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            style={{ transformPerspective: 1000 }}
            className="relative w-full max-w-[360px]"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-cyan-500/35 blur-2xl" />

            <div className="glass-card relative overflow-hidden rounded-[2rem] p-5">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-br from-[#121329] via-[#0c0d1f] to-[#080914] dark:border-white/10">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={`${profile?.name || 'Atharv Manik Pawar'} portrait`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="absolute inset-0 bg-grid-pattern grid-bg opacity-40" />
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-violet-400/40 bg-gradient-to-br from-violet-600/30 to-blue-600/30 shadow-glow">
                      <span className="font-display text-3xl font-bold tracking-wider text-white">
                        AMP
                      </span>
                    </div>
                    <p className="relative mt-5 font-display text-lg font-semibold text-white">
                      {profile?.name || 'Atharv Manik Pawar'}
                    </p>
                    <p className="relative mt-1 font-mono text-xs text-violet-300">
                      {profile?.role || 'Full Stack Developer'}
                    </p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05050b]/90 via-[#05050b]/45 to-transparent p-4">
                  <div className="flex items-center justify-between text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Open to Opportunities
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
                      <MapPin className="h-3 w-3 text-violet-400" />
                      India
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-200/70 bg-slate-100/60 px-2 py-2.5 dark:border-white/10 dark:bg-white/5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">Full Stack</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Web &amp; APIs</p>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-slate-100/60 px-2 py-2.5 dark:border-white/10 dark:bg-white/5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">3+</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Systems Built</p>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-slate-100/60 px-2 py-2.5 dark:border-white/10 dark:bg-white/5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">2026</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">B.E. Grad</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
