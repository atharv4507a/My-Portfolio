import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { useTheme } from '../context/ThemeContext';
import Preloader from '../components/Preloader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AmbientBackground from '../components/three/AmbientBackground';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import EducationSection from '../components/sections/EducationSection';
import CertificatesSection from '../components/sections/CertificatesSection';
import ContactSection from '../components/sections/ContactSection';
import ProjectModal from '../components/ProjectModal';

const HomePage = () => {
  const { theme } = useTheme();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const loadPortfolio = async () => {
    try {
      setError('');
      const res = await api.get('/portfolio');
      setData(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to connect to the portfolio API server. Please ensure the backend and MongoDB are running.'
      );
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="relative min-h-screen"
    >
      <Preloader isReady={Boolean(data || error)} />
      <AmbientBackground isDark={theme === 'dark'} />
      <Navbar />

      {error && !data ? (
        <main className="flex min-h-screen items-center justify-center px-4 pt-20">
          <div className="glass-panel max-w-lg rounded-3xl p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Backend Connection Required
            </h1>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{error}</p>
            <button
              type="button"
              onClick={loadPortfolio}
              className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Retry Connection
            </button>
          </div>
        </main>
      ) : (
        data && (
          <main>
            <HeroSection profile={data.profile} />
            <AboutSection profile={data.profile} />
            <SkillsSection skills={data.skills} />
            <ProjectsSection
              projects={data.projects}
              onSelectProject={setSelectedProject}
            />
            <ExperienceSection experiences={data.experiences} />
            <EducationSection education={data.profile?.education || []} />
            <CertificatesSection certificates={data.profile?.certificates || []} />
            <ContactSection profile={data.profile} />
          </main>
        )
      )}

      <Footer profile={data?.profile} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
};

export default HomePage;
