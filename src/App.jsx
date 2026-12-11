import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { portfolioData } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { CertificatesSection } from './sections/CertificatesSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { FooterSection } from './sections/FooterSection';
import { HeroSection } from './sections/HeroSection';
import { LanguagesSection } from './sections/LanguagesSection';
import { SkillsSection } from './sections/SkillsSection';
import { SpeakingSection } from './sections/SpeakingSection';
import { VenturesSection } from './sections/VenturesSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      document.body.style.overflow = '';
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLoading]);

  const {
    profile,
    experience,
    sessions,
    ventures,
    skills,
    education,
    certificates,
    languages,
    contact,
  } = portfolioData;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen
              key="portfolio-loader"
              name={profile.name}
              subtitle="Founder & CEO · Zephora Mentor"
              location={profile.location}
              preloadSrc={profile.photo}
              onComplete={handleLoadingComplete}
            />
          )}
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.035]"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <div className="relative z-10" aria-hidden={isLoading}>
          <Navbar
            name={profile.shortName}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main id="main-content">
            <HeroSection profile={profile} isReady={!isLoading} />
            <AboutSection profile={profile} />
            <ExperienceSection experience={experience} />
            <SpeakingSection sessions={sessions} />
            <VenturesSection ventures={ventures} />
            <SkillsSection skills={skills} />
            <EducationSection education={education} />
            <CertificatesSection certificates={certificates} />
            <LanguagesSection languages={languages} />
            <ContactSection contact={contact} location={profile.location} />
          </main>

          <FooterSection name={profile.name} location={profile.location} />
        </div>
      </div>
    </MotionConfig>
  );
}
