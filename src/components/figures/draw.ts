import type { Figure } from '../../types/figure';
import { drawBeam } from './Beam';
import { drawBlock } from './Block';
import { drawChart } from './Chart';
import { drawCircuit } from './Circuit';
import { drawConnection } from './Connection';
import { drawCycle } from './Cycle';
import { drawForensic } from './Forensic';
import { drawFrame } from './Frame';
import { drawHydraulic } from './Hydraulic';
import { drawLadder } from './Ladder';
import { drawLogic } from './Logic';
import { drawMachine } from './Machine';
import { drawMechanism } from './Mechanism';
import { drawMicroscopy } from './Microscopy';
import { drawOneLine } from './OneLine';
import { drawPattern } from './Pattern';
import { drawPhasor } from './Phasor';
import { drawPlant } from './Plant';
import { drawPlot } from './Plot';
import { drawPrescription } from './Prescription';
import { drawRoad } from './Road';
import { drawSection } from './Section';
import { drawSignal } from './Signal';
import { drawSoil } from './Soil';
import { drawSurvey } from './Survey';
import { drawTruss } from './Truss';
import { drawWall } from './Wall';
import type { Sheet } from './primitives';

export function draw(s: Sheet, f: Figure) {
  switch (f.type) {
    case 'beam': return drawBeam(s, f);
    case 'truss': return drawTruss(s, f);
    case 'frame': return drawFrame(s, f);
    case 'section': return drawSection(s, f);
    case 'connection': return drawConnection(s, f);
    case 'wall': return drawWall(s, f);
    case 'soil': return drawSoil(s, f);
    case 'hydraulic': return drawHydraulic(s, f);
    case 'survey': return drawSurvey(s, f);
    case 'plot': return drawPlot(s, f);
    case 'circuit': return drawCircuit(s, f);
    case 'oneline': return drawOneLine(s, f);
    case 'phasor': return drawPhasor(s, f);
    case 'ladder': return drawLadder(s, f);
    case 'logic': return drawLogic(s, f);
    case 'block': return drawBlock(s, f);
    case 'cycle': return drawCycle(s, f);
    case 'plant': return drawPlant(s, f);
    case 'machine': return drawMachine(s, f);
    case 'mechanism': return drawMechanism(s, f);
    case 'prescription': return drawPrescription(s, f);
    case 'chart': return drawChart(s, f);
    case 'pattern': return drawPattern(s, f);
    case 'road': return drawRoad(s, f);
    case 'signal': return drawSignal(s, f);
    case 'forensic': return drawForensic(s, f);
    case 'microscopy': return drawMicroscopy(s, f);
    case 'bloodBankGrid':
    case 'picture': return; // HTML table / <img>, see FigureView
  }
}
