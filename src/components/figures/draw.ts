import type { Figure } from '../../types/figure';
import { drawBeam } from './Beam';
import { drawConnection } from './Connection';
import { drawFrame } from './Frame';
import { drawHydraulic } from './Hydraulic';
import { drawPlot } from './Plot';
import { drawSection } from './Section';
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
    case 'picture': return; // an <img>, see FigureView
  }
}
