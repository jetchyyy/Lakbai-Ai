import React from 'react';
import type { Figure } from '../../../types/figure';
import { FigureView } from '../../figures/LazyFigure';
import { DashboardScreen, ProblemScreen, ResultScreen } from '../engineering/Screens';
import { MECHANICAL_FACTS, MECHANICAL_SAMPLE } from './mechanicalFacts';

/** Screens for the /mechanical device stage. The drawing is the app's own figure. */

const RANKINE: Figure = {
  type: 'cycle',
  axes: 'Ts',
  dome: true,
  states: [
    { id: '1', x: 8.4, y: 9 },
    { id: '2', x: 8.4, y: 2 },
    { id: '3', y: 2, on: 'liquid' },
    { id: 'f', y: 6, on: 'liquid' },
    { id: 'g', y: 6, on: 'vapor' },
  ],
  paths: [
    { from: '1', to: '2' },
    { from: '2', to: '3' },
    { from: '3', to: 'f', bulge: 'down' },
    { from: 'f', to: 'g' },
    { from: 'g', to: '1', bulge: 'down' },
  ],
};

export const MechanicalDesktop: React.FC = () => (
  <DashboardScreen
    license="Mechanical Engineer"
    facts={MECHANICAL_FACTS}
    accuracy={[62, 67, 58]}
    review={[
      { code: 'IPPE', topic: 'Refrigeration' },
      { code: 'MEMA', topic: 'Engineering economy' },
      { code: 'MDSP', topic: 'Gears' },
    ]}
  />
);

export const MechanicalResult: React.FC = () => <ResultScreen sample={MECHANICAL_SAMPLE} passing={70} />;

export const MechanicalProblem: React.FC = () => (
  <ProblemScreen
    code="IPPE"
    question="h1 = 3200, h2 = 2200 and h3 = 200 kJ/kg. Neglecting pump work, what is the cycle efficiency?"
    figure={<FigureView figure={RANKINE} />}
    options={['31.3%', '33.3%', '45.5%', '66.7%']}
    answer={1}
    steps={[
      ['Work', '3200 − 2200 = 1000'],
      ['Heat', '3200 − 200 = 3000'],
      ['Divide', '1000 / 3000'],
      ['Answer', '33.3%'],
    ]}
  />
);
