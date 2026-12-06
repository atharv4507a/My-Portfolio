import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ isReady, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (isReady && prev >= 92) return 100;
        if (!isReady && prev >= 88) return 88;
        return Math.min(100, prev + (isReady ? 14 : 7));
      });
    }, 45);

    return () => clearInterval(interval);
  }, [isReady]);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setVisible(false);
        if (onComplete) onComplete();
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050b] text-white"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-violet-600/20 blur-[110px]" />
          <div className="pointer-events-none absolute h-56 w-56 translate-x-16 translate-y-12 rounded-full bg-blue-500/20 blur-[100px]" />

          {/* Orbital emblem */}
          <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-violet-500/40 border-t-violet-400"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
              className="absolute inset-2 rounded-full border border-blue-500/30 border-b-cyan-400"
            />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md"
            >
              <span className="font-display text-xl font-bold tracking-wider text-gradient">
                AMP
              </span>
            </motion.div>
          </div>

          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-slate-400">
              Atharv Manik Pawar
            </p>
            <div className="mt-4 h-1 w-52 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.15 }}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-slate-500">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
