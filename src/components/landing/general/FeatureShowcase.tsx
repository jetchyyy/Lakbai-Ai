import React from 'react';
import { licenseById, isLicenseOpen } from '../../../data/licenses';
import { SITE_GAMES } from '../../../data/siteStats';
import type { Features } from '../../../shared/sync-keys';
import { ShowcaseMarquee, type Shot } from '../ShowcaseMarquee';
import { AnalyticsScreen, FlashcardScreen, GamesScreen, QuizScreen, StreakScreen } from '../PhoneScreens';
import { PhoneHome } from '../PhoneHome';
import { CivilPhoneProblem } from '../civil/CivilScreens';
import { DesktopHome } from './DeviceScreens';
import { DosageScreen } from '../nursing/NursingScreens';
import { PharmacyDesktop, PharmacyResult } from '../pharmacy/PharmacyScreens';

/** `license`: whose screen it is; shown only while that license is open. */
const SHOTS: (Shot & { license?: string })[] = [
  { title: 'Know what to study today', body: 'One short review of what you missed and what you’re about to forget.', screen: <PhoneHome />, tone: 'navy', phone: 'bottom', tilt: -3, callout: '7 back tomorrow' },
  { title: 'Your whole review on a laptop', body: 'Start on your laptop, finish on your phone. Your progress follows you.', screen: <DesktopHome />, tone: 'light', phone: 'bottom', tilt: 0, device: 'laptop' },
  { title: 'Answers you can learn from', body: 'Every question is explained, with the standard or law behind it.', screen: <QuizScreen />, tone: 'orange', phone: 'top', tilt: 3 },
  { title: 'Worked solutions', body: 'Formulas, drawings and every step for engineering problems.', screen: <CivilPhoneProblem />, tone: 'navy', phone: 'bottom', tilt: -2, license: 'civil' },
  { title: 'Drills for your license', body: 'Like Dosage Drill for nurses, with the working shown.', screen: <DosageScreen />, tone: 'light', phone: 'top', tilt: 3, license: 'nursing' },
  { title: 'Practice made for your exam', body: 'Prescriptions, curves, circuits and drawings, on a screen big enough to work on.', screen: <PharmacyDesktop />, tone: 'orange', phone: 'bottom', tilt: 0, device: 'laptop', license: 'pharmacy' },
  { title: 'Timed mock exams', body: 'Sit a full paper and get scored by your board’s passing rule.', screen: <PharmacyResult />, tone: 'navy', phone: 'top', tilt: -3, license: 'pharmacy' },
  { title: 'Flashcards that stick', body: 'What you don’t know yet comes back before you forget it.', screen: <FlashcardScreen />, tone: 'light', phone: 'bottom', tilt: 2 },
  { title: `${SITE_GAMES.length} study games`, body: 'Quick Run, Match, Crossword and more for when drills get heavy.', screen: <GamesScreen />, tone: 'orange', phone: 'top', tilt: 3 },
  { title: 'Find your weak spots', body: 'Accuracy by subject and topic, so you know what to review next.', screen: <AnalyticsScreen />, tone: 'navy', phone: 'bottom', tilt: -2 },
  { title: 'Rewards for showing up', body: 'Keep your streak, earn coins and spin daily.', screen: <StreakScreen />, tone: 'light', phone: 'top', tilt: -3, callout: '12-day streak' },
];

/** What every license gets, on real screens: iPhones and laptops in one sliding row. */
export const FeatureShowcase: React.FC<{ features: Features }> = ({ features }) => {
  const shots = SHOTS.filter((s) => {
    const license = s.license && licenseById(s.license);
    return !license || isLicenseOpen(license, features);
  });
  return <ShowcaseMarquee shots={shots} label="Lakbai AI features on phones and laptops" />;
};
