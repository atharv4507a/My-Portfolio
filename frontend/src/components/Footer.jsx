import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = ({ profile }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/80 bg-white/70 py-10 backdrop-blur-xl dark:border-white/10 dark:bg-[#05050b]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {profile?.name || 'Atharv Manik Pawar'}
          </p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:justify-start">
            <MapPin className="h-3.5 w-3.5 text-violet-500" />
            {profile?.location || 'Maharashtra, India'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {profile?.phone && (
            <a
              href={`tel:${profile.phone}`}
              aria-label="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-cyan-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Phone className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {year} Atharv Manik Pawar. Full Stack Developer.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
