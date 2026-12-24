import React, { useId } from 'react';
import { DashboardScreen, ProblemScreen, ResultScreen } from '../engineering/Screens';
import { CIVIL_PAPER_FACTS, CIVIL_SAMPLE } from './civilFacts';

/** Screens for the /civil landing page device stage. */
export const CivilDesktopHome: React.FC = () => (
  <DashboardScreen
    license="Civil Engineering"
    facts={CIVIL_PAPER_FACTS}
    accuracy={[64, 71, 58]}
    review={[
      { code: 'CSTR', topic: 'Shear and moment in beams' },
      { code: 'CMST', topic: 'Traverse adjustment' },
      { code: 'CHGE', topic: 'Bernoulli equation' },
    ]}
  />
);

const ARROWS = [40, 68, 96, 124, 152, 180, 208, 236, 264];

/** Simply supported beam, 6 m span, 20 kN/m uniform load. Pin left, roller right. */
const BeamFigure: React.FC = () => {
  const head = useId();
  return (
    <svg
      viewBox="0 0 304 138"
      className="w-full text-slate-800 dark:text-slate-100"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      role="img"
      aria-label="Simply supported beam, 6 metre span, carrying 20 kilonewtons per metre over its whole length"
    >
      <defs>
        <marker id={head} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#e8620c" stroke="none" />
        </marker>
      </defs>
      <text x="152" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e8620c" stroke="none">
        w = 20 kN/m
      </text>
      <path d="M40 22H264" stroke="#e8620c" />
      {ARROWS.map((x) => (
        <path key={x} d={`M${x} 22V55`} stroke="#e8620c" markerEnd={`url(#${head})`} />
      ))}
      <rect x="40" y="56" width="224" height="11" rx="1.5" className="fill-slate-200 dark:fill-slate-700" />
      {/* pin and roller supports */}
      <path d="M40 67 30 84H50Z M26 85H54" />
      <circle cx="264" cy="75" r="8" />
      <path d="M250 85H278" />
      <path d="M28 85 22 91M36 85 30 91M44 85 38 91M52 85 46 91M254 85 248 91M262 85 256 91M270 85 264 91M278 85 272 91" strokeWidth={1} />
      {/* span dimension */}
      <path d="M40 101V117M264 101V117M40 109H264M36 113 44 105M260 113 268 105" strokeWidth={1} />
      <text x="152" y="128" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor" stroke="none">
        L = 6 m
      </text>
      <g fontSize="12" fontWeight="700" fill="currentColor" stroke="none">
        <text x="14" y="66">A</text>
        <text x="280" y="66">B</text>
      </g>
    </svg>
  );
};

/** The beam problem with its drawing and worked solution. */
export const CivilPhoneProblem: React.FC = () => (
  <ProblemScreen
    code="CSTR"
    question="What is the maximum bending moment in this simply supported beam?"
    figure={<BeamFigure />}
    options={['60 kN·m', '90 kN·m', '120 kN·m', '180 kN·m']}
    answer={1}
    steps={[
      ['Given', 'w = 20 kN/m, L = 6 m'],
      ['Reactions', 'R = wL/2 = 60 kN each'],
      ['Formula', 'M = wL²/8, at midspan'],
      ['Substitute', 'M = 20 × 6² / 8'],
      ['Answer', 'M = 90 kN·m'],
    ]}
  />
);

/** A sample mock board result with the 35/35/30 weighting. */
export const CivilPhoneResult: React.FC = () => <ResultScreen sample={CIVIL_SAMPLE} passing={70} />;
