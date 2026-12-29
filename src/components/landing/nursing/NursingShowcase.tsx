import React from 'react';
import { ShowcaseMarquee, type Shot } from '../ShowcaseMarquee';
import { DosageScreen, LabScreen, MockBoardScreen, NurseFlashcard, NurseHome, NurseQuiz, PriorityScreen } from './NursingScreens';

/** The Nursing (NLE) screens, in the same App Store style marquee as the CEEPA page. */
const NURSING_SHOTS: Shot[] = [
  { title: 'Situational questions', body: 'Check your answer and see the explanation and its source.', screen: <NurseQuiz />, tone: 'navy', phone: 'bottom', tilt: -3, callout: '✓ Correct · explained' },
  { title: 'Dosage Drill', body: 'Tablets, mL, drip rates and mg/kg, with the working shown.', screen: <DosageScreen />, tone: 'orange', phone: 'top', tilt: 3 },
  { title: 'Lab Values', body: 'Is it low, normal or high? Learn the adult ranges fast.', screen: <LabScreen />, tone: 'light', phone: 'bottom', tilt: 2 },
  { title: 'Priority Call', body: 'Who do you see first? Practice ABC, Maslow and triage.', screen: <PriorityScreen />, tone: 'navy', phone: 'top', tilt: -3, callout: 'Airway first' },
  { title: 'Flashcards for all five papers', body: 'Flip a card, check the answer, mark it Got It or Need Review.', screen: <NurseFlashcard />, tone: 'orange', phone: 'bottom', tilt: -2 },
  { title: 'Mock board exams', body: 'One paper at a time: 100 items in 2 hours, like the NLE.', screen: <MockBoardScreen />, tone: 'light', phone: 'top', tilt: 3 },
  { title: 'Your review, every day', body: 'What you missed and what you’re about to forget, in one short session.', screen: <NurseHome />, tone: 'navy', phone: 'bottom', tilt: -2, callout: '9-day streak' },
];

export const NursingShowcase: React.FC = () => <ShowcaseMarquee shots={NURSING_SHOTS} label="Inside the Nursing reviewer" />;
