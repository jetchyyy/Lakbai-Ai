# MedTech Figures Guide (`mtle`)

Use these JSON schemas in `figure` fields for `CCHE`, `MICP`, `CMIC`, `HEMA`, and `BBSR` items. Do not write raw SVG.

## 1. `bloodBankGrid`

2D agglutination reaction grid for `BBSR` (ABO forward/reverse and Rh typing, antibody screen/panel, and crossmatch). Renders as a horizontally scrollable table at phone width.

### Fields
- `type`: `"bloodBankGrid"` (required)
- `title`: `string` (optional)
- `rowHeader`: `string` (optional, default `"Sample"`)
- `groups`: `{ label: string, span: number }[]` (optional; `span` values must sum to `headers.length`)
- `headers`: `string[]` (required, non-empty)
- `rows`: `{ label: string, cells: BloodBankCell[] }[]` (required; each `cells.length` must equal `headers.length`)
- `caption`: `string` (optional)

### Allowed cell values
- Agglutination grades: `"0"`, `"w+"`, `"1+"`, `"2+"`, `"3+"`, `"4+"`
- Special reactions / states: `"mf"` (mixed-field), `"H"` (hemolysis), `"NT"` (not tested)
- Antigen profile columns: `"+"`, `"0"`

### Examples

#### ABO Forward/Reverse & Rh Typing
```json
{
  "type": "bloodBankGrid",
  "title": "ABO & Rh Typing",
  "rowHeader": "Patient",
  "groups": [
    { "label": "Forward Typing", "span": 3 },
    { "label": "Reverse Typing", "span": 2 }
  ],
  "headers": ["Anti-A", "Anti-B", "Anti-D", "A1 cells", "B cells"],
  "rows": [
    { "label": "Case 1", "cells": ["4+", "0", "3+", "0", "4+"] }
  ]
}
```

#### Antibody Identification Panel
```json
{
  "type": "bloodBankGrid",
  "title": "Antibody Identification Panel",
  "rowHeader": "Cell",
  "groups": [
    { "label": "Antigen Profile", "span": 7 },
    { "label": "Phases", "span": 4 }
  ],
  "headers": ["D", "C", "E", "c", "e", "K", "Fya", "IS", "37°C", "AHG", "CC"],
  "rows": [
    { "label": "1", "cells": ["+", "+", "0", "0", "+", "0", "+", "0", "0", "3+", "NT"] },
    { "label": "2", "cells": ["+", "0", "+", "+", "0", "+", "0", "0", "w+", "2+", "NT"] },
    { "label": "3", "cells": ["0", "0", "0", "+", "+", "0", "0", "0", "0", "0", "2+"] },
    { "label": "AC", "cells": ["NT", "NT", "NT", "NT", "NT", "NT", "NT", "0", "0", "0", "2+"] }
  ]
}
```

#### Crossmatch
```json
{
  "type": "bloodBankGrid",
  "title": "Major Crossmatch",
  "rowHeader": "Unit",
  "headers": ["IS", "37°C", "AHG", "CC"],
  "rows": [
    { "label": "Donor 1", "cells": ["0", "0", "0", "2+"] },
    { "label": "Donor 2", "cells": ["H", "NT", "NT", "NT"] }
  ]
}
```

---

## 2. `microscopy`

High-contrast schematic panels for `HEMA`, `CMIC`, and `MICP`. Shows 1 to 4 specimens, each labelled with a single distinct capital letter (`"A"`–`"Z"`). Never put the specimen name in `caption` or `label`.

### Fields
- `type`: `"microscopy"` (required)
- `specimens`: `MicroscopySpecimen[]` (required, 1 to 4 items; `label` must be a unique single capital letter `/^[A-Z]$/`)
- `caption`: `string` (optional)

### Sub-kinds and allowed values

1. **RBC morphology (`kind: "rbc"`)**
   - `shape`: `"discocyte"` | `"spherocyte"` | `"target"` | `"sickle"` | `"schistocyte"` | `"elliptocyte"` | `"teardrop"` | `"burr"` | `"acanthocyte"` | `"stomatocyte"`
   - `inclusion` (optional): `"howell-jolly"` | `"basophilic-stippling"` | `"pappenheimer"`

2. **Urine casts (`kind: "urineCast"`)**
   - `cast`: `"hyaline"` | `"rbc"` | `"wbc"` | `"granular"` | `"waxy"` | `"fatty"`

3. **Urine crystals (`kind: "urineCrystal"`)**
   - `crystal`: `"calcium-oxalate-dihydrate"` | `"uric-acid"` | `"triple-phosphate"` | `"cystine"` | `"tyrosine"` | `"leucine"` | `"cholesterol"` | `"ammonium-biurate"`

4. **Parasite eggs (`kind: "parasiteEgg"`)**
   - `egg`: `"ascaris-fertilized"` | `"trichuris"` | `"enterobius"` | `"hookworm"` | `"schistosoma-japonicum"` | `"schistosoma-mansoni"` | `"schistosoma-haematobium"` | `"taenia"` | `"diphyllobothrium"` | `"hymenolepis-nana"`

### Examples

#### Four RBC morphologies
```json
{
  "type": "microscopy",
  "specimens": [
    { "kind": "rbc", "shape": "discocyte", "label": "A" },
    { "kind": "rbc", "shape": "spherocyte", "label": "B" },
    { "kind": "rbc", "shape": "target", "label": "C" },
    { "kind": "rbc", "shape": "sickle", "label": "D" }
  ]
}
```

#### Single parasite egg
```json
{
  "type": "microscopy",
  "specimens": [
    { "kind": "parasiteEgg", "egg": "schistosoma-mansoni", "label": "A" }
  ]
}
```

---

## 3. Existing Reusable Kinds

- `plot`: Levey-Jennings QC charts (Westgard rules), Beer-Lambert calibration curves, Henderson-Hasselbalch / titration curves, enzyme kinetics.
- `chart` (`kind: "table"` or `"bar"`): lab result panels, CBC indices, biochemical tables.
