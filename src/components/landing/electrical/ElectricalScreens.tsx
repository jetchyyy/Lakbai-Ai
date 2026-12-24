import React from 'react';
import type { Figure } from '../../../types/figure';
import { FigureView } from '../../figures/LazyFigure';
import { DashboardScreen, ProblemScreen, ResultScreen } from '../engineering/Screens';
import { ELECTRICAL, type ElectricalExam } from './electricalFacts';

/** Screens for the /electrical device stage. The drawings are the app's own figures. */

const CIRCUIT: Figure = {
  type: 'circuit',
  elements: [
    { kind: 'voltage-source', from: [0, 0], to: [0, 3], label: '24 V' },
    { kind: 'resistor', from: [0, 3], to: [3, 3], label: '4 Ω' },
    { kind: 'resistor', from: [3, 3], to: [3, 0], label: '6 Ω', current: 'I' },
    { kind: 'wire', from: [3, 3], to: [6, 3] },
    { kind: 'resistor', from: [6, 3], to: [6, 0], label: '12 Ω' },
    { kind: 'wire', from: [0, 0], to: [3, 0] },
    { kind: 'wire', from: [3, 0], to: [6, 0] },
  ],
};

const LADDER: Figure = {
  type: 'ladder',
  rungs: [
    [
      { kind: 'pb-nc', label: 'Stop' },
      { parallel: [[{ kind: 'pb-no', label: 'Start' }], [{ kind: 'no', label: 'M' }]] },
      { kind: 'overload', label: 'OL' },
      { kind: 'coil', label: 'M' },
    ],
  ],
};

const DASHBOARD = {
  ree: {
    accuracy: [68, 61, 57],
    review: [
      { code: 'EMAT', topic: 'Differential equations' },
      { code: 'ESAS', topic: 'Engineering economy' },
      { code: 'EEPS', topic: 'Power system analysis' },
    ],
  },
  rme: {
    accuracy: [66, 59],
    review: [
      { code: 'MTEC', topic: 'Motor control circuits' },
      { code: 'MPEC', topic: 'Wiring and protection' },
      { code: 'MTEC', topic: 'Test equipment' },
    ],
  },
};

export const ElectricalDesktop: React.FC<{ exam: ElectricalExam }> = ({ exam }) => (
  <DashboardScreen license={ELECTRICAL[exam].name} facts={ELECTRICAL[exam].facts} {...DASHBOARD[exam]} />
);

export const ElectricalResult: React.FC<{ exam: ElectricalExam }> = ({ exam }) => <ResultScreen sample={ELECTRICAL[exam].sample} passing={70} />;

export const ElectricalProblem: React.FC<{ exam: ElectricalExam }> = ({ exam }) =>
  exam === 'ree' ? (
    <ProblemScreen
      code="EEPS"
      question="What current flows through the 6 Ω resistor?"
      figure={<FigureView figure={CIRCUIT} />}
      options={['1 A', '2 A', '3 A', '4 A']}
      answer={1}
      steps={[
        ['Parallel', '6 ∥ 12 = 4 Ω'],
        ['Total', 'R = 4 + 4 = 8 Ω'],
        ['Source', '24 / 8 = 3 A'],
        ['Divide', 'I = 3 × 12 / 18'],
        ['Answer', 'I = 2 A'],
      ]}
    />
  ) : (
    <ProblemScreen
      code="MTEC"
      question="What does the M contact across the Start button do?"
      figure={<FigureView figure={LADDER} />}
      options={['Stops the motor', 'Keeps coil M on', 'Trips on overload', 'Reverses it']}
      answer={1}
      steps={[
        ['Start', 'Coil M turns on'],
        ['Contact', 'M closes across Start'],
        ['Release', 'Current now flows through M'],
        ['Answer', 'It seals the motor in'],
      ]}
    />
  );
