import { useEffect, useState } from 'react';
import AOS from 'aos';
import { THEME } from './config/theme';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { PRACTICE_CIRCLE_DEFAULT } from './data/practiceCircleOptions';
import { CONSULTATION_DEFAULT } from './data/consultationOptions';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Chapter I — Arrive
import Hero from './sections/Hero';
import FivePracticePrinciples from './sections/FivePracticePrinciples';
import YogaDirectionExplorer from './sections/YogaDirectionExplorer';
import YogaPhilosophy from './sections/YogaPhilosophy';
import YogaProgrammeCatalogue from './sections/YogaProgrammeCatalogue';

// Chapter II — Explore Your Practice
import TraditionalYogaCampaign from './sections/TraditionalYogaCampaign';
import HathaYoga from './sections/HathaYoga';
import VinyasaInspiredYoga from './sections/VinyasaInspiredYoga';
import AshtangaInspiredYoga from './sections/AshtangaInspiredYoga';
import GentleAndRestorativeYoga from './sections/GentleAndRestorativeYoga';
import BeginnerYoga from './sections/BeginnerYoga';
import WomensAndInclusiveYoga from './sections/WomensAndInclusiveYoga';
import ChairAndMatureAdultYoga from './sections/ChairAndMatureAdultYoga';
import ProfessionalYoga from './sections/ProfessionalYoga';
import MeditationAndMindfulness from './sections/MeditationAndMindfulness';
import PranayamaAndBreathAwareness from './sections/PranayamaAndBreathAwareness';
import InteractivePracticeCircle from './sections/InteractivePracticeCircle';
import AsanaReferenceLibrary from './sections/AsanaReferenceLibrary';
import EightLimbsOfYoga from './sections/EightLimbsOfYoga';
import MorningAndEveningPractice from './sections/MorningAndEveningPractice';

// Chapter III — Learn and Connect
import YogaStudioExperience from './sections/YogaStudioExperience';
import YogaProps from './sections/YogaProps';
import GuidedStudioWalkthrough from './sections/GuidedStudioWalkthrough';
import YogaInstructors from './sections/YogaInstructors';
import WeeklyClassSchedule from './sections/WeeklyClassSchedule';
import IllustrativePracticeWeek from './sections/IllustrativePracticeWeek';
import IndividualAndGroupYoga from './sections/IndividualAndGroupYoga';
import YogaWorkshops from './sections/YogaWorkshops';
import RetreatInspiration from './sections/RetreatInspiration';
import CorporateAndCommunityYoga from './sections/CorporateAndCommunityYoga';
import PracticeComfortAndEtiquette from './sections/PracticeComfortAndEtiquette';
import PracticePreparationAndReflection from './sections/PracticePreparationAndReflection';

// Chapter IV — Begin Your Journey
import YogaMemberships from './sections/YogaMemberships';
import MembershipComparisonSection from './sections/MembershipComparisonSection';
import IndividualYogaPackages from './sections/IndividualYogaPackages';
import GroupClassPasses from './sections/GroupClassPasses';
import YogaLearningJourney from './sections/YogaLearningJourney';
import WhyChooseLEO from './sections/WhyChooseLEO';

// Chapter V — Return to Yourself
import LivingCircleJournal from './sections/LivingCircleJournal';
import YogaGallery from './sections/YogaGallery';
import StudentPerspectives from './sections/StudentPerspectives';
import YogaConsultation from './sections/YogaConsultation';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';

const OBSERVED_SECTIONS = [
  'philosophy',
  'programmes',
  'meditation',
  'studio-experience',
  'instructors',
  'timetable',
  'memberships',
];

export default function App() {
  const prefersReduced = useReducedMotion();
  const activeSection = useActiveSection(OBSERVED_SECTIONS);

  // Temporary non-persistent state (no localStorage / sessionStorage)
  const [practiceCirclePrefs, setPracticeCirclePrefs] = useState(
    PRACTICE_CIRCLE_DEFAULT
  );
  const [consultationState, setConsultationState] = useState(
    CONSULTATION_DEFAULT
  );

  useEffect(() => {
    AOS.init({
      duration: THEME.animation.duration,
      easing: THEME.animation.easing,
      offset: THEME.animation.offset,
      once: THEME.animation.once,
      mirror: THEME.animation.mirror,
      disable: () => prefersReduced,
    });
  }, [prefersReduced]);

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleSelectDirection = (dir) => {
    setPracticeCirclePrefs((prev) => ({
      ...prev,
      practiceInterest: dir.practiceInterest || 'Exploring Options',
    }));
    scrollToElement('practice-circle');
  };

  const handleTransferToConsultation = (circlePrefs, matchedProgTitle) => {
    const interestMap = {
      'Traditional Yoga': 'Traditional Yoga',
      'Flowing Movement': 'Flowing Movement',
      'Structured Yoga Learning': 'Traditional Yoga',
      'Gentle Yoga': 'Gentle Practice',
      'Beginner Yoga': 'Beginner Yoga',
      Meditation: 'Meditation',
      'Breath Awareness': 'Breath Awareness',
      'Supported Movement': 'Supported Movement',
      'Yoga Philosophy': 'Yoga Philosophy',
      'Individual Guidance': 'Individual Instruction',
    };

    const expMap = {
      'Exploring Yoga for the First Time': 'First-Time Yoga Explorer',
      Beginner: 'Beginner',
      'Returning to Practice': 'Returning to Yoga',
      'Regular Practitioner': 'Regular Practitioner',
      'Experienced Practitioner': 'Experienced Practitioner',
    };

    const formatMap = {
      'Group Yoga Class': 'Group Yoga',
      'Individual Yoga Session': 'Individual Yoga',
      'Small Group Practice': 'Small Group Learning',
      Workshop: 'Workshop',
      'Meditation Session': 'Meditation Session',
      'Mixed Learning Formats': 'Mixed Learning Formats',
    };

    setConsultationState((prev) => ({
      ...prev,
      practiceInterest: interestMap[circlePrefs.practiceInterest] || 'Exploring Options',
      experienceLevel: expMap[circlePrefs.experienceLevel] || 'Exploring Options',
      preferredProgramme: matchedProgTitle || prev.preferredProgramme,
      learningFormat: formatMap[circlePrefs.learningFormat] || 'Exploring Options',
      duration: circlePrefs.duration,
      timePreference: circlePrefs.timePreference,
      environment:
        circlePrefs.environment === 'Chair-Supported Practice Space'
          ? 'Supported Practice Space'
          : circlePrefs.environment,
    }));

    scrollToElement('consultation');
  };

  const handleSelectMembershipForConsultation = (plan) => {
    setConsultationState((prev) => ({
      ...prev,
      membershipDuration: plan.durationFilterKey,
      membershipPlan: plan.title,
    }));
    scrollToElement('consultation');
  };

  const handleSelectProgrammeForConsultation = (programmeTitle) => {
    setConsultationState((prev) => ({
      ...prev,
      preferredProgramme: programmeTitle,
    }));
    scrollToElement('consultation');
  };

  return (
    <div className="min-h-screen max-w-[1920px] mx-auto bg-[#FAF8F2] text-[#303039]">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        {/* Chapter I — Arrive */}
        <Hero />
        <FivePracticePrinciples />
        <YogaDirectionExplorer onSelectDirection={handleSelectDirection} />
        <YogaPhilosophy />
        <YogaProgrammeCatalogue
          onSelectProgrammeForConsultation={handleSelectProgrammeForConsultation}
        />

        {/* Chapter II — Explore Your Practice */}
        <TraditionalYogaCampaign />
        <HathaYoga />
        <VinyasaInspiredYoga />
        <AshtangaInspiredYoga />
        <GentleAndRestorativeYoga />
        <BeginnerYoga onExploreBeginner={() => scrollToElement('timetable')} />
        <WomensAndInclusiveYoga />
        <ChairAndMatureAdultYoga />
        <ProfessionalYoga />
        <MeditationAndMindfulness />
        <PranayamaAndBreathAwareness />
        <InteractivePracticeCircle
          preferences={practiceCirclePrefs}
          onChangePreferences={setPracticeCirclePrefs}
          onReset={() => setPracticeCirclePrefs(PRACTICE_CIRCLE_DEFAULT)}
          onTransferToConsultation={handleTransferToConsultation}
        />
        <AsanaReferenceLibrary />
        <EightLimbsOfYoga />
        <MorningAndEveningPractice />

        {/* Chapter III — Learn and Connect */}
        <YogaStudioExperience />
        <YogaProps />
        <GuidedStudioWalkthrough />
        <YogaInstructors />
        <WeeklyClassSchedule />
        <IllustrativePracticeWeek />
        <IndividualAndGroupYoga />
        <YogaWorkshops />
        <RetreatInspiration />
        <CorporateAndCommunityYoga />
        <PracticeComfortAndEtiquette />
        <PracticePreparationAndReflection />

        {/* Chapter IV — Begin Your Journey */}
        <YogaMemberships onSelectMembership={handleSelectMembershipForConsultation} />
        <MembershipComparisonSection
          onSelectMembership={handleSelectMembershipForConsultation}
        />
        <IndividualYogaPackages />
        <GroupClassPasses />
        <YogaLearningJourney />
        <WhyChooseLEO />

        {/* Chapter V — Return to Yourself */}
        <LivingCircleJournal />
        <YogaGallery />
        <StudentPerspectives />
        <YogaConsultation
          state={consultationState}
          onChangeState={setConsultationState}
          onReset={() => setConsultationState(CONSULTATION_DEFAULT)}
        />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
