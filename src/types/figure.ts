/**
 * Engineering figures as data; <FigureView> draws them as SVG. Content writers never write SVG.
 * Coordinates are in the figure's own length unit (m unless `unit` says otherwise), x to the right, y up.
 * `label` is shown exactly as written (plain text, e.g. "P = 20 kN"); leave it out to show `value` + unit.
 */
interface FigureBase {
  /** Short caption under the drawing. */
  caption?: string;
  /** Length unit shown on dimensions. Default "m" ("mm" for sections and connections). */
  unit?: string;
}

export type SupportKind = 'pin' | 'roller' | 'fixed' | 'hinge';

export interface BeamFigure extends FigureBase {
  type: 'beam';
  length: number;
  /** `hinge` is an internal hinge. A fixed support must sit at 0 or `length`. */
  supports: { at: number; kind: SupportKind; label?: string }[];
  loads: (
    | { kind: 'point'; at: number; value?: number; label?: string; up?: boolean }
    /** Uniform when `w2` is omitted; otherwise varies linearly from `w1` (at `from`) to `w2` (at `to`). */
    | { kind: 'distributed'; from: number; to: number; w1: number; w2?: number; label?: string }
    | { kind: 'moment'; at: number; value?: number; label?: string; clockwise: boolean }
  )[];
  /** Dimension marks along the beam; default: every support, load and end. */
  dims?: number[];
}

export interface Joint { id: string; x: number; y: number }
export interface JointLoad { at: string; dir: 'up' | 'down' | 'left' | 'right'; value?: number; label?: string }

export interface TrussFigure extends FigureBase {
  type: 'truss';
  joints: Joint[];
  /** Pairs of joint ids. */
  members: [string, string][];
  supports: { at: string; kind: 'pin' | 'roller' }[];
  loads: JointLoad[];
}

export interface FrameFigure extends FigureBase {
  type: 'frame';
  joints: Joint[];
  members: { from: string; to: string; label?: string; /** Uniform load on the member. */ w?: { value: number; dir: 'down' | 'left' | 'right'; label?: string } }[];
  supports: { at: string; kind: SupportKind }[];
  loads: JointLoad[];
}

/** Cross-sections. All dimensions in `unit` (normally "mm"). */
export interface SectionFigure extends FigureBase {
  type: 'section';
  shape:
    | { kind: 'rect'; b: number; h: number }
    | { kind: 'tee'; bf: number; tf: number; bw: number; h: number }
    | { kind: 'wide-flange'; bf: number; tf: number; tw: number; d: number }
    | { kind: 'circle'; d: number; /** Inner diameter for a hollow section. */ di?: number }
    | { kind: 'box'; b: number; h: number; t: number };
  /** Reinforcing bars: `y` is the distance from the bottom face to the row's centroid. */
  bars?: { count: number; dia: number; y: number; label?: string }[];
  stirrups?: boolean;
  /** `plain` for steel, cast iron, timber or any other material. Default: concrete for rect and tee, plain for the rest. */
  material?: 'concrete' | 'plain';
  /** Effective depth, drawn from the top face. */
  d?: number;
}

/** Bolted or welded plate connection seen from the front; origin at the plate's bottom-left. */
export interface ConnectionFigure extends FigureBase {
  type: 'connection';
  plate: { width: number; height: number; label?: string };
  bolts?: { x: number; y: number }[];
  boltDia?: number;
  welds?: { x1: number; y1: number; x2: number; y2: number; label?: string }[];
  load?: { x: number; y: number; dir: 'up' | 'down' | 'left' | 'right'; label: string };
}

/** Gravity dam or retaining wall. `profile` is the wall outline, in order; the retained side is on the left. */
export interface WallFigure extends FigureBase {
  type: 'wall';
  profile: { x: number; y: number }[];
  /** Retained material on the left, up to elevation `top`; layers listed from the top down. */
  left?: { kind: 'water' | 'soil'; top: number; label?: string }[];
  right?: { kind: 'water' | 'soil'; top: number; label?: string }[];
  dims?: { from: { x: number; y: number }; to: { x: number; y: number }; label: string }[];
}

export interface SoilFigure extends FigureBase {
  type: 'soil';
  /** From the ground surface down. */
  layers: { thickness: number; name: string; props?: string[]; kind?: 'sand' | 'clay' | 'gravel' | 'rock' | 'fill' }[];
  /** Depth of the water table below the ground surface. */
  waterTable?: number;
  /** `widthLabel` replaces the printed width, e.g. "B = ?" when the question asks for it. */
  footing?: { width: number; depth: number; label?: string; widthLabel?: string };
  pile?: { width: number; length: number; label?: string };
  surcharge?: string;
  /** Points of interest, by depth. */
  points?: { depth: number; label: string }[];
}

/** Reservoir and pipe layouts, and open-channel sections. */
export interface HydraulicFigure extends FigureBase {
  type: 'hydraulic';
  layout:
    | { kind: 'channel'; shape: 'rect' | 'trapezoid' | 'triangle' | 'circle'; /** Bottom width (or diameter). */ b: number; y: number; /** Horizontal per 1 vertical. */ z?: number; labels?: { b?: string; y?: string; z?: string } }
    | { kind: 'pipes'; reservoirs: { id: string; x: number; elev: number; label?: string }[]; nodes: { id: string; x: number; elev: number; label?: string }[]; pipes: { from: string; to: string; label?: string }[] }
    | { kind: 'gate'; /** Depth of the gate's top edge below the water surface. */ topDepth: number; /** Length of the gate measured along its slope (not its vertical rise). */ height: number; /** Angle from horizontal, degrees. */ angle: number; hinge?: 'top' | 'bottom'; label?: string };
}

/** Plan view of a survey: traverse, triangle or horizontal curve; or a vertical curve in elevation. */
export interface SurveyFigure extends FigureBase {
  type: 'survey';
  layout:
    | { kind: 'traverse'; points: { id: string; x: number; y: number }[]; lines: { from: string; to: string; label?: string }[]; north?: boolean }
    | { kind: 'horizontal-curve'; /** Central angle, degrees. */ angle: number; labels?: Partial<Record<'R' | 'T' | 'L' | 'I' | 'E' | 'M' | 'C', string>> }
    | { kind: 'vertical-curve'; /** Percent grades. */ g1: number; g2: number; labels?: Partial<Record<'g1' | 'g2' | 'L' | 'PC' | 'PI' | 'PT', string>> };
}

export interface PlotFigure extends FigureBase {
  type: 'plot';
  xLabel: string;
  yLabel: string;
  series: { points: [number, number][]; label?: string; /** Fill down to y = 0. */ fill?: boolean; dashed?: boolean }[];
  marks?: { x: number; y: number; label: string }[];
}

/** A grid point [x, y], y up. Circuits, logic and block diagrams use small whole numbers (0 to about 8). */
export type GridPoint = [number, number];

export type CircuitElementKind =
  | 'wire' | 'resistor' | 'inductor' | 'capacitor' | 'impedance'
  /** `voltage-source` is DC (+ at `to`), `battery` too, `ac-source` a sine, `current-source` an arrow toward `to`. */
  | 'battery' | 'voltage-source' | 'ac-source' | 'current-source'
  /** Dependent sources (diamonds), same directions. */
  | 'dependent-voltage' | 'dependent-current'
  /** Anode at `from`, cathode at `to`. */
  | 'diode' | 'zener' | 'led' | 'scr'
  | 'switch' | 'fuse' | 'breaker' | 'lamp'
  | 'ammeter' | 'voltmeter' | 'wattmeter' | 'motor' | 'generator';

export interface CircuitFigure extends FigureBase {
  type: 'circuit';
  /** Two-terminal parts between grid points, each horizontal or vertical. Give parts at least 2 grid units. */
  elements: { kind: CircuitElementKind; from: GridPoint; to: GridPoint; label?: string; /** Arrow beside the part pointing toward `to`, e.g. "I1". */ current?: string }[];
  /**
   * Parts with three or four terminals, centred at `at`.
   * opamp: inputs at (x-1, y+1) for `-` and (x-1, y-1) for `+` (`flip` swaps them), output at (x+1, y).
   * npn, pnp: base (x-1, y), collector (x, y+1), emitter (x, y-1).
   * transformer: primary (x-1, y+1) and (x-1, y-1), secondary (x+1, y+1) and (x+1, y-1).
   */
  parts?: { kind: 'opamp' | 'npn' | 'pnp' | 'transformer'; at: GridPoint; label?: string; flip?: boolean }[];
  /** Open terminals (small circles), e.g. "a" and "b". */
  terminals?: { at: GridPoint; label?: string }[];
  grounds?: GridPoint[];
  /** Node names or voltages at a point. */
  notes?: { at: GridPoint; text: string }[];
}

/** Single-line diagram of a power system. Buses are thick bars; x to the right, y up. */
export interface OneLineFigure extends FigureBase {
  type: 'oneline';
  buses: { id: string; x: number; y: number; label?: string }[];
  /** Lines, cables and transformers between buses. Two branches between the same buses are drawn side by side. */
  branches: { from: string; to: string; kind: 'line' | 'transformer'; label?: string; breakers?: boolean }[];
  /** Equipment on a bus, drawn on the given side. */
  devices?: { bus: string; kind: 'generator' | 'motor' | 'load' | 'capacitor' | 'grid'; side: 'left' | 'right' | 'up' | 'down'; label?: string }[];
  /** Fault mark (lightning arrow) on a bus. */
  fault?: { bus: string; label?: string };
}

export interface PhasorFigure extends FigureBase {
  type: 'phasor';
  /** Angles in degrees, counterclockwise from the reference (to the right). `from` starts the arrow at the tip of an earlier phasor (by label). */
  phasors: { mag: number; angle: number; label: string; from?: string; dashed?: boolean }[];
  /** Angle marks between two directions, in degrees. */
  arcs?: { from: number; to: number; label: string }[];
}

export type LadderPart =
  | { kind: 'no' | 'nc' | 'pb-no' | 'pb-nc' | 'overload' | 'coil' | 'lamp' | 'timer-no' | 'timer-nc'; label: string }
  /** Parallel paths, each a series of parts. */
  | { parallel: LadderPart[][] };

/** Control circuit between two rails. Each rung is a series of parts, left to right. */
export interface LadderFigure extends FigureBase {
  type: 'ladder';
  rails?: [string, string];
  rungs: LadderPart[][];
}

/** Gates with signals from left to right. */
export interface LogicFigure extends FigureBase {
  type: 'logic';
  inputs: string[];
  /** Listed so that a gate only uses inputs and gates named before it. `column` and `row` place it (row 0 at the top; halves allowed). */
  gates: { id: string; kind: 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor'; column: number; row: number; in: string[] }[];
  outputs: { from: string; label: string }[];
}

/** Control system block diagram on a grid; y up. */
export interface BlockFigure extends FigureBase {
  type: 'block';
  nodes: { id: string; kind: 'block' | 'sum' | 'pickoff' | 'input' | 'output'; at: GridPoint; label?: string }[];
  /** `route` "vh" goes up or down first, then across; default across first. `sign` is shown where the arrow enters a sum. */
  links: { from: string; to: string; route?: 'hv' | 'vh'; sign?: '+' | '-'; label?: string }[];
}

/** A picture (equipment, instrument, material, test) for "what is shown?" items. Never for anything with dimensions. */
export interface PictureFigure extends FigureBase {
  type: 'picture';
  /** `/civil/<name>.webp` or `/electrical/<name>.svg` in public/ (either extension). The name must not give away the answer. */
  src: string;
  /** What can be seen, without naming the answer. */
  alt: string;
}

export type Figure =
  | BeamFigure | TrussFigure | FrameFigure | SectionFigure | ConnectionFigure
  | WallFigure | SoilFigure | HydraulicFigure | SurveyFigure | PlotFigure | PictureFigure
  | CircuitFigure | OneLineFigure | PhasorFigure | LadderFigure | LogicFigure | BlockFigure;
export type FigureType = Figure['type'];
