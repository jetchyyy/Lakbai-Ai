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

/**
 * Property diagram drawn as a sketch, not to scale. x and y run 0 to 10. `axes` prints the axis names:
 * Ts, Pv, Ph (refrigeration), hs (Mollier) or psychro (dry bulb against humidity ratio).
 */
export interface CycleFigure extends FigureBase {
  type: 'cycle';
  axes: 'Ts' | 'Pv' | 'Ph' | 'hs' | 'psychro';
  /** Saturation dome (Ts, Pv, Ph). Its top is at (5, 8.6); it meets y = 0.8 at x = 1 and x = 9. */
  dome?: boolean;
  /**
   * State points. Give `x` and `y`, or `y` and `on` to sit exactly on the dome's liquid or vapor side,
   * or `x` and `on: 'saturation'` to sit on the psychrometric saturation curve. `xOf` takes the x of another state
   * (an isentropic step on T-s, constant volume on P-v, throttling on P-h). The id is printed.
   */
  states: { id: string; x?: number; y?: number; xOf?: string; on?: 'liquid' | 'vapor' | 'saturation'; label?: string }[];
  /** Process lines with an arrow. `bulge` bends the middle up or down (a constant-pressure line on T-s bulges down). */
  paths: { from: string; to: string; bulge?: 'up' | 'down'; dashed?: boolean; label?: string }[];
}

export type PlantPart =
  | 'boiler' | 'turbine' | 'condenser' | 'pump' | 'compressor' | 'combustor' | 'expansion-valve' | 'evaporator'
  | 'heat-exchanger' | 'heater' | 'cooling-tower' | 'tank' | 'valve' | 'generator' | 'motor' | 'engine' | 'fan' | 'box' | 'in' | 'out' | 'junction';

/** Flow diagram of a plant: parts on a grid (x right, y up, whole or half numbers, 0 to about 6) joined by pipes with arrows. */
export interface PlantFigure extends FigureBase {
  type: 'plant';
  /** `label` replaces the printed name. `in` and `out` are open pipe ends; `junction` is a dot where pipes meet. */
  parts: { id: string; kind: PlantPart; at: GridPoint; label?: string }[];
  /** `route` "vh" goes up or down first, then across; default across first. `shaft` is a double line without an arrow. `state` is printed beside the pipe, e.g. "3" or "3: 4 MPa". */
  pipes: { from: string; to: string; route?: 'hv' | 'vh'; state?: string; shaft?: boolean; dashed?: boolean }[];
}

/** Machine parts, not to scale unless sizes are given. */
export interface MachineFigure extends FigureBase {
  type: 'machine';
  layout:
    /** Two pulleys or sprockets. `drive` is the left wheel. */
    | { kind: 'belt'; d1: number; d2: number; crossed?: boolean; labels?: { d1?: string; d2?: string; c?: string; t1?: string; t2?: string }; /** Turning direction of the left wheel. */ clockwise?: boolean }
    /** Gears in mesh from left to right by relative size (teeth or pitch diameter). `onShaft` puts a gear on the shaft of the gear before it instead of in mesh. */
    | { kind: 'gears'; gears: { size: number; label: string; onShaft?: boolean }[]; internal?: boolean }
    /** Shaft seen from the side. Positions run along `length`. */
    | {
        kind: 'shaft'; length: number; bearings: { at: number; label?: string }[];
        /** Steps of different thickness; default one plain shaft. */
        steps?: { from: number; to: number; dia: number; label?: string }[];
        wheels?: { at: number; size: number; label?: string }[];
        loads?: { at: number; dir: 'up' | 'down'; label: string }[];
        torques?: { at: number; label: string; reverse?: boolean }[];
        dims?: number[];
      }
    /** Helical spring under an axial load. */
    | { kind: 'spring'; coils: number; tension?: boolean; labels?: { load?: string; D?: string; d?: string; free?: string } }
    /** Block brake: drum centre at the origin, shoe pressed on its top; lever pivot and force placed by distance along the lever. */
    | { kind: 'block-brake'; pivot: number; force: number; labels?: { r?: string; a?: string; b?: string; F?: string; c?: string }; clockwise?: boolean }
    /** Band around a drum; `wrap` in degrees (90 to 300). */
    | { kind: 'band-brake'; wrap: number; labels?: { r?: string; wrap?: string; t1?: string; t2?: string }; clockwise?: boolean }
    /** Journal bearing cut across the shaft. */
    | { kind: 'journal'; labels?: { load?: string; d?: string; clearance?: string }; clockwise?: boolean }
    /** Thin or thick cylinder under pressure, seen along its axis. */
    | { kind: 'cylinder'; di: number; do: number; labels?: { p?: string; di?: string; do?: string; t?: string } }
    /** Flat or square key between shaft and hub, cut across the shaft. */
    | { kind: 'key'; labels?: { d?: string; b?: string; h?: string; T?: string } };
}

export interface MechanismFigure extends FigureBase {
  type: 'mechanism';
  layout:
    /** Bars and pins. `ground` is a fixed pivot, `slider` a block on a guide at `angle` degrees (default 0). */
    | {
        kind: 'linkage';
        joints: { id: string; x: number; y: number; kind?: 'pin' | 'ground' | 'slider' | 'point'; angle?: number }[];
        links: { from: string; to: string; label?: string }[];
        /** Turning arrow at a ground pivot. */
        turn?: { at: string; clockwise: boolean; label?: string };
        /** Angle of a link from the horizontal, drawn at its first joint. */
        angles?: { at: string; to: string; label: string }[];
        arrows?: { at: string; dir: 'up' | 'down' | 'left' | 'right'; label: string }[];
      }
    /** Plate cam with a follower on top. */
    | { kind: 'cam'; base: number; lift: number; follower: 'knife' | 'roller' | 'flat'; offset?: number; clockwise?: boolean; labels?: { base?: string; lift?: string; offset?: string } }
    /** Sun, planets, ring and arm. Sizes are teeth or diameters; the ring must equal sun + 2 planets. */
    | { kind: 'planetary'; sun: number; planet: number; ring: number; planets?: number; labels?: { sun?: string; planet?: string; ring?: string; arm?: string } };
}

/** A picture (equipment, instrument, material, test) for "what is shown?" items. Never for anything with dimensions. */
export interface PictureFigure extends FigureBase {
  type: 'picture';
  /** `/civil/<name>.webp`, `/electrical/<name>.svg`, `/mechanical/<name>.svg` or `/signs/<name>.png|svg` in public/ (either extension). The name must not give away the answer. */
  src: string;
  /** What can be seen, without naming the answer. */
  alt: string;
}

/** Philippine prescription (standard or PDEA yellow Rx) or pharmacy dispensing/compounding label. */
export interface PrescriptionFigure extends FigureBase {
  type: 'prescription';
  kind: 'rx' | 'yellow-rx' | 'label';
  header?: string;
  date?: string;
  patient?: string;
  /** Drug name, strength, dosage form, quantity, and Sig. */
  rxLines: string[];
  prescriber?: string;
  licenseNo?: string;
  ptrNo?: string;
  s2No?: string;
  footer?: string;
}

/** Data table or chart (bar, line, pie) for data interpretation items. */
export type ChartFigure = FigureBase & (
  | { type: 'chart'; kind: 'table'; title?: string; headers: string[]; rows: (string | number)[][] }
  | { type: 'chart'; kind: 'bar' | 'line'; title?: string; categories: string[]; series: { name: string; values: number[] }[]; axisLabel?: string; showValues?: boolean }
  | { type: 'chart'; kind: 'pie'; title?: string; slices: { label: string; percent: number }[] }
);

export type PatternShapeKind =
  | 'circle' | 'square' | 'triangle' | 'diamond' | 'pentagon' | 'hexagon'
  | 'star' | 'arrow' | 'line' | 'dot' | 'cross' | 'half-circle';

export type PatternPosition =
  | 'top-left' | 'top' | 'top-right'
  | 'left' | 'center' | 'right'
  | 'bottom-left' | 'bottom' | 'bottom-right';

export interface PatternShape {
  kind: PatternShapeKind;
  /** Position on a 3x3 grid inside the cell. Default 'center'. */
  position?: PatternPosition;
  /** Relative size inside the cell. Default 'm'. */
  size?: 's' | 'm' | 'l';
  /** Rotation in degrees, clockwise. Default 0. */
  rotation?: number;
  /** Fill style. Default 'none'. */
  fill?: 'none' | 'solid' | 'striped' | 'half';
  /** Optional repeat count inside the position. Default 1. */
  count?: number;
}

/** A cell is a list of shapes, or '?' for the unknown cell. */
export type PatternCell = PatternShape[] | '?';

/** Abstract reasoning pattern: a sequence or 2x2/3x3 grid with one '?' and four choices Figure A–D. */
export interface PatternFigure extends FigureBase {
  type: 'pattern';
  sequence?: PatternCell[];
  grid?: PatternCell[][];
  choices: [PatternShape[], PatternShape[], PatternShape[], PatternShape[]];
}

/** An arm of an intersection seen from above, N at the top. */
export type RoadArm = 'N' | 'S' | 'E' | 'W';
/** A road seen from above; traffic keeps right. */
export interface RoadFigure extends FigureBase {
  type: 'road';
  /** `tee` has no N arm; `straight` runs S to N. */
  layout: 'cross' | 'tee' | 'straight' | 'roundabout';
  /** Line between the two directions (default broken-white). For `solid-broken-yellow` the solid line is on the northbound side. */
  center?: 'broken-white' | 'solid-white' | 'broken-yellow' | 'solid-yellow' | 'double-yellow' | 'solid-broken-yellow';
  /** Lanes per direction (default 1). Lane 1 is next to the center line. */
  lanes?: 1 | 2;
  vehicles?: {
    /** One capital letter, e.g. "A", as named in the question. */
    label: string;
    kind: 'car' | 'motorcycle' | 'jeepney' | 'bus' | 'truck' | 'bicycle' | 'ambulance' | 'fire-truck' | 'police';
    /** The arm it comes from. */
    from: RoadArm;
    /** Where it wants to go; draws an arrow. `overtake` curves into the opposite lane. */
    move?: 'straight' | 'left' | 'right' | 'u-turn' | 'overtake' | 'parked';
    lane?: 1 | 2;
    /** `inside`: already in the intersection or roundabout. */
    at?: 'approach' | 'inside';
  }[];
  controls?: { arm: RoadArm; kind: 'stop' | 'give-way' | 'red' | 'yellow' | 'green' }[];
  crosswalks?: RoadArm[];
  /** A person on that arm's crosswalk. */
  pedestrian?: RoadArm;
  yellowBox?: boolean;
}

/** A traffic light, a toll lane light, or a driver's hand signal seen from behind. */
export interface SignalFigure extends FigureBase {
  type: 'signal';
  shown:
    | { kind: 'light'; color: 'red' | 'yellow' | 'green'; flashing?: boolean; arrow?: 'left' | 'right' | 'up' }
    | { kind: 'lane'; mark: 'red-x' | 'green-arrow' }
    | { kind: 'hand'; pose: 'left' | 'right' | 'stop' };
}

/** A friction ridge detail (Galton detail). `short-ridge` is also called an island. */
export type RidgeDetail = 'ending' | 'bifurcation' | 'dot' | 'short-ridge' | 'enclosure' | 'spur' | 'bridge';
/** Forensic science drawings (Criminology). Labels are single capital letters named in the question; never the answer. */
export interface ForensicFigure extends FigureBase {
  type: 'forensic';
  shown:
    /** `opens` is the side of the picture a loop's ridges enter and leave by (default left); say which hand in the question. `n: 2` picks the second core or delta. */
    | { kind: 'fingerprint'; pattern: 'plain-arch' | 'tented-arch' | 'loop' | 'plain-whorl' | 'central-pocket' | 'double-loop'; opens?: 'left' | 'right'; marks?: { at: 'core' | 'delta'; n?: 1 | 2; label: string }[] }
    /** One to four panels, each with one circled detail. */
    | { kind: 'ridges'; details: { detail: RidgeDetail; label: string }[] }
    /** A centerfire cartridge cut open. */
    | { kind: 'cartridge'; rim: 'rimless' | 'rimmed'; marks: { part: 'bullet' | 'case' | 'powder' | 'primer' | 'rim'; label: string }[] }
    /** A rifled bore from the muzzle. An even number of lands, so opposite ones face each other. */
    | { kind: 'barrel'; lands: 4 | 6 | 8; marks: { part: 'land' | 'groove' | 'land-diameter' | 'groove-diameter'; label: string }[] }
    /** A fired bullet, nose up; the rifling marks lean to the side of the twist. */
    | { kind: 'bullet'; twist: 'left' | 'right'; marks?: { part: 'land-mark' | 'groove-mark' | 'base' | 'nose'; label: string }[] }
    /** Chart tracings; `reacts` draws a clear reaction after that question on every channel. */
    | { kind: 'polygraph'; channels: { trace: 'breathing' | 'skin' | 'cardio'; label: string }[]; questions: { label: string; reacts?: boolean }[] };
}

export type BloodBankCell = '0' | 'w+' | '1+' | '2+' | '3+' | '4+' | 'mf' | 'H' | 'NT' | '+';

/** Blood bank reaction grid (ABO/Rh typing, antibody screen/panel, crossmatch). */
export interface BloodBankGridFigure extends FigureBase {
  type: 'bloodBankGrid';
  title?: string;
  /** Optional label for the row-name column (e.g. "Sample", "Cell"). */
  rowHeader?: string;
  /** Optional grouped column headers above `headers`; spans must sum to `headers.length`. */
  groups?: { label: string; span: number }[];
  headers: string[];
  rows: { label: string; cells: BloodBankCell[] }[];
}

export type RbcShape =
  | 'discocyte'
  | 'spherocyte'
  | 'target'
  | 'sickle'
  | 'schistocyte'
  | 'elliptocyte'
  | 'teardrop'
  | 'burr'
  | 'acanthocyte'
  | 'stomatocyte';

export type RbcInclusion = 'howell-jolly' | 'basophilic-stippling' | 'pappenheimer';

export type UrineCastKind = 'hyaline' | 'rbc' | 'wbc' | 'granular' | 'waxy' | 'fatty';

export type UrineCrystalKind =
  | 'calcium-oxalate-dihydrate'
  | 'uric-acid'
  | 'triple-phosphate'
  | 'cystine'
  | 'tyrosine'
  | 'leucine'
  | 'cholesterol'
  | 'ammonium-biurate';

export type ParasiteEggKind =
  | 'ascaris-fertilized'
  | 'trichuris'
  | 'enterobius'
  | 'hookworm'
  | 'schistosoma-japonicum'
  | 'schistosoma-mansoni'
  | 'schistosoma-haematobium'
  | 'taenia'
  | 'diphyllobothrium'
  | 'hymenolepis-nana';

export type MicroscopySpecimen =
  | { kind: 'rbc'; shape: RbcShape; inclusion?: RbcInclusion; label: string }
  | { kind: 'urineCast'; cast: UrineCastKind; label: string }
  | { kind: 'urineCrystal'; crystal: UrineCrystalKind; label: string }
  | { kind: 'parasiteEgg'; egg: ParasiteEggKind; label: string };

/** High-contrast schematic microscopy panels (HEMA, CMIC, MICP). Labels are single capital letters; never the answer. */
export interface MicroscopyFigure extends FigureBase {
  type: 'microscopy';
  /** 1 to 4 specimens labelled with single capital letters. */
  specimens: MicroscopySpecimen[];
}

export type Figure =
  | BeamFigure | TrussFigure | FrameFigure | SectionFigure | ConnectionFigure
  | WallFigure | SoilFigure | HydraulicFigure | SurveyFigure | PlotFigure | PictureFigure
  | CircuitFigure | OneLineFigure | PhasorFigure | LadderFigure | LogicFigure | BlockFigure
  | CycleFigure | PlantFigure | MachineFigure | MechanismFigure | PrescriptionFigure
  | ChartFigure | PatternFigure | RoadFigure | SignalFigure | ForensicFigure
  | BloodBankGridFigure | MicroscopyFigure;
export type FigureType = Figure['type'];
