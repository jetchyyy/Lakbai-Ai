import React from 'react';
import { ShowcaseMarquee, type Shot } from '../ShowcaseMarquee';
import { DosageScreen, LabScreen, MockBoardScreen, NurseFlashcard, NurseHome, NurseQuiz, PriorityScreen } from './NursingScreens';

/** The Nursing (NLE) screens, in the same App Store style marquee as the CEEPA page. */
const NURSING_SHOTS: Shot[] = [
  { title: 'Situational questions', body: 'NLE-style situations, each answer explained with its source.', screen: <NurseQuiz />, tone: 'navy', phone: 'bottom', tilt: -3, callout: '✓ Correct · explained' },
  { title: 'Dosage Drill', body: 'Tablets, mL, drip rates and mg/kg, with the working shown.', screen: <DosageScreen />, tone: 'orange', phone: 'top', tilt: 3 },
  { title: 'Lab Values', body: 'Is it low, normal or high? Learn the adult ranges fast.', screen: <LabScreen />, tone: 'light', phone: 'bottom', tilt: 2 },
  { title: 'Priority Call', body: 'Who do you see first? Practice ABC, Maslow and triage.', screen: <PriorityScreen />, tone: 'navy', phone: 'top', tilt: -3, callout: 'Airway first' },
  { title: 'Flashcards for all five papers', body: 'Formulas, normal values and DOH programs that stick.', screen: <NurseFlashcard />, tone: 'orange', phone: 'bottom', tilt: -2 },
  { title: 'Mock board exams', body: 'Board format: 100 items and 2 hours per paper.', screen: <MockBoardScreen />, tone: 'light', phone: 'top', tilt: 3 },
  { title: 'Your review, every day', body: 'A daily challenge and your weakest paper, right on your home screen.', screen: <NurseHome />, tone: 'navy', phone: 'bottom', tilt: -2, callout: '🔥 9-day streak' },
];

export const NursingShowcase: React.FC = () => <ShowcaseMarquee shots={NURSING_SHOTS} label="Inside the Nursing reviewer" />;
