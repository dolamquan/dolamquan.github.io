---
name: Quan Do
description: A researcher drawn as a textbook figure of a multicore chip.
colors:
  paper: "#fbfbf9"
  ink: "#141414"
  ink-2: "#4b5058"
  rule-soft: "#c9ced6"
  grid: "#e4e9f0"
  die-field: "#f3f6fa"
  die: "#2f6fdf"
  die-ink: "#1f4fae"
  die-tint: "#e8effc"
  die-tint-2: "#d5e1f8"
  signal: "#e85d2a"
  signal-ink: "#b3401a"
  signal-tint: "#fde8de"
  offchip-rule: "#3a3d42"
  offchip-muted: "#b9bdc4"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 9.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 115"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 2.9rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 110"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  block-label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1rem, 1.7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 106"
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  question:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.22rem"
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.3
  identifier:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  none: "0px"
spacing:
  hairline: "1px"
  line: "1.5px"
  unit: "8px"
  stack: "16px"
  gutter: "2.5rem"
  pad: "clamp(1rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 9vw, 7.5rem)"
  wrap: "1240px"
components:
  die-block:
    backgroundColor: "{colors.die-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.block-label}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1rem 0.95rem"
  die-block-memory:
    backgroundColor: "{colors.die-tint-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  die-block-io:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  block-identifier:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.die-ink}"
    typography: "{typography.identifier}"
    rounded: "{rounded.none}"
    padding: "0.05rem 0.4rem"
  pin-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.9rem 0.85rem"
  pin-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  pin:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.9rem 0.6rem"
  pin-hover:
    backgroundColor: "{colors.signal-tint}"
    textColor: "{colors.ink}"
  thread-tag:
    backgroundColor: "{colors.die-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.identifier}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.55rem"
  subfigure:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "1rem"
  button-offchip-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.15rem"
  button-offchip-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  button-offchip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.15rem"
---

# Design System: Quan Do

## Overview

**Creative North Star: "The Annotated Die"**

The site is one textbook figure of a multicore chip, then the chapter that explains it. Everything is drawn, not decorated: black 1.5px linework on white figure paper, a pale blue-gray engineering grid inside the die, flat die-blue fills on the blocks, and a single signal orange that exists only to show the live datapath, hover, focus, and selection. Depth is carried by line weight and tint, never by soft cards.

Density is that of a well-set textbook page: generous margins around a dense, labeled figure, then long-form serif reading with Archivo heads and numbered "Fig. n." captions. The figure vocabulary (blocks, identifiers seated in borders, stubs into a bus, pins with leads) is reused at every scale below the hero, so sub-figures, stage diagrams, bar charts, and list markers all read as parts of the same drawing.

The world rejects the al-folio arrangement (headshot left, bio right, news list) and anything rounded, glossy, or gradient-washed.

**Key Characteristics:**
- Square corners everywhere; line weight (1px / 1.5px / 2px / 6px) is the hierarchy.
- One accent, orange, reserved for state and the active path.
- Three faces with strict jobs: Archivo draws, Source Serif 4 reads, JetBrains Mono identifies.
- Captions in "Fig. n." form with the number set in bold Archivo.
- Motion is a single 2.4s packet on load plus 160-220ms state transitions on one ease-out curve.

## Colors

A cool technical-drawing palette: near-white paper, true-black ink, a family of die blues, and one hot orange signal.

### Primary
- **Die Blue** (die): saturated fill for quantities only (bar chart fills). Its tints carry the block surfaces.
- **Die Ink** (die-ink): blue for identifiers (block codes, section codes, reference numbers, course group heads) and default link underlines.
- **Die Tint** (die-tint): fill of core blocks, thread tags, sub-figure nodes, stage boxes, list markers.
- **Die Tint Deep** (die-tint-2): the shared-cache block, overlaid with 24px vertical bank lines at 16% die-ink.

### Secondary
- **Signal Orange** (signal): the active datapath. Hovered/active block borders, the lit bus, the travelling packet, focus outlines, hot edges and nodes in sub-figures, primary pin and button hover fill, caret.
- **Signal Ink** (signal-ink): orange text on paper (link hover, active block identifier) where plain signal would fail contrast.
- **Signal Tint** (signal-tint): secondary pin hover fill, targeted thread tag, hot nodes, text selection.

### Neutral
- **Figure Paper** (paper): page background and every "outside the die" surface (I/O blocks, pins, identifiers, sub-figures, plates).
- **Ink** (ink): all linework, primary text, the primary pin fill, and the off-chip footer band.
- **Ink 2** (ink-2): secondary text, captions, metadata, sub-labels.
- **Soft Rule** (rule-soft): 1px dividers between threads, roles, table rows, and the top bar's bottom edge.
- **Grid** (grid): 16px engineering grid lines inside the die.
- **Die Field** (die-field): the die's ground under the grid.
- **Off-chip Rule / Off-chip Muted** (offchip-rule, offchip-muted): divider and meta text on the ink footer.

### Named Rules
**The One Signal Rule.** Orange means "this is the live path": state, focus, selection, the active datapath, and hot elements in figures. Never use it as a static decorative fill, heading color, or brand wash.

**The Fill-Means-Silicon Rule.** Blue tints fill things that are on the die (cores, cache, stages, nodes); paper fills things at its boundary (I/O, pins, identifiers, figures). Choose the fill by where the element sits in the drawing.

## Typography

**Display Font:** Archivo (variable width axis), with Helvetica Neue, Arial
**Body Font:** Source Serif 4 (optical sizing on), with Georgia
**Label/Mono Font:** JetBrains Mono, with ui-monospace

**Character:** Archivo, stretched wide and heavy, is the draftsman's lettering on the figure; Source Serif 4 is the textbook body that explains it. Mono appears only where a real identifier or measurement is printed.

### Hierarchy
- **Display** (800, wdth 115, clamp 3.25-6rem, 0.92): the name as figure title, and the "Off-chip" footer title (clamp 2.75-5.5rem). Twice per page at most.
- **Headline** (800, wdth 110, clamp 1.9-2.9rem, 1): section heads, ruled underneath with 2px ink.
- **Title** (700, clamp 1.4-1.85rem, 1.15, balanced): thread titles; org and school names use the same face at 1.35-1.45rem.
- **Block Label** (700, wdth 106, clamp 1.1-1.5rem): labels inside die blocks; bottom-row blocks drop to clamp 1-1.15rem.
- **Body** (400, 1.0625rem, 1.6): reading text, capped at 64-80ch.
- **Question** (italic 400, 1.22rem, 1.45): the one research question that leads each thread.
- **Caption** (400, 0.88-0.98rem, 1.5): figure captions in ink-2, led by a bold Archivo "Fig. n."
- **Label** (Archivo 500-700, 0.74-0.98rem): role titles, dates, part chips, table heads, dt terms, bar labels.
- **Identifier** (JetBrains Mono 500, 0.72-0.82rem): block codes, thread tags, section cross-reference codes, bar values, GPA. Tabular numerals.

### Named Rules
**The Mono-Is-Evidence Rule.** JetBrains Mono is only for strings that are literally identifiers or measured values (a block code, a percentage, a GPA). Prose, headings, and labels never go mono; the bus legend sets only "Bus" in mono and the rest in Archivo.

**The Fig. n. Rule.** Every figure carries a numbered caption, "Fig. n." in bold Archivo followed by a serif sentence that states what is shown and one real fact.

## Layout

A single centered column (max 1240px, side padding clamp 1-3rem) with sections separated by clamp 4.5-7.5rem. The hero is the name, one role line, then the chip figure at full content width with the pins column to its right; the live caption sits beneath it.

Research threads use a three-column grid (13rem metadata rail, fluid text, 24rem figure) with 2.5rem gutters; the figure is sticky (top 5rem) beside the text on desktop. Industry entries use a 16rem rail plus text. Education is 1.3fr/1fr/1fr; community duties are three equal columns topped by 2px ink rules.

Breakpoints: at 1100px threads drop to rail + text with the figure under the text; at 900px the pins move above the die and stack on a 2px ink rail on the left that runs into the die's top edge, and the bottom die row becomes 2x2; at 720px the top bar unsticks and stacks, core blocks stack, the bus protocol text hides, and every multi-column grid becomes one column with figures static.

Spacing is loose in prose and tight inside the figure: 8px between part chips, 14-18px between blocks and pins, 16px between pipeline stages.

## Elevation & Depth

The system is flat. Depth is expressed by line weight, fill tint, and the die's grid ground, not by shadow. The one shadow in the system is a state response on die blocks: a 1px orange ring plus a tight, warm drop that lifts the active block off the grid while its path is lit. The top bar uses 94% paper over content, not blur.

### Shadow Vocabulary
- **Active block lift** (`box-shadow: 0 0 0 1px var(--signal), 0 10px 24px -14px rgba(179, 64, 26, 0.45)`): die blocks on hover or focus only.

### Named Rules
**The Flat-At-Rest Rule.** Nothing casts a shadow at rest. Elevation appears only on an active block, and only in signal orange.

## Shapes

Every corner is square (0 radius). Form comes from technical-drawing devices: 1.5px ink boxes, identifier tabs seated across a box's top border, 2px stubs dropping from blocks into a 6px bus, pin leads (2px, 4px for the primary pin) connecting pads to the die, registration corners (14px L-brackets) at two die corners, 7px square list markers, arrowheads drawn from CSS borders between pipeline stages, and 135deg hatching for muted bars.

**The Drawn-Not-Styled Rule.** New elements are built from line, box, tab, stub, and lead. If a shape could not appear in a textbook block diagram, it does not belong.

## Components

### Die Block (signature)
Every top-level section is a block on the chip.
- **Shape:** square, 1.5px ink border, padding 1.1rem 1rem 0.95rem; cores hold min-height 12.5rem.
- **Fill:** die-tint for cores, die-tint-2 with bank lines for the shared cache, paper for I/O, manuscripts, and community.
- **Content:** a mono identifier tab seated on the top border, Archivo label, serif sub-line, and (cores only) two paper part chips at the bottom.
- **Hover / Focus:** border and ring go signal with the active lift; the identifier tab turns signal-ink with a signal border; the stub thickens 2x and turns orange; the bus line lights orange; the figure caption rewrites to that block's caption. Transitions 180ms ease-out.

### Bus and Packet
A 6px ink line in a 64px clipped track between the two die rows. Its legend is a paper tab on the die's top border: "Bus" in mono die-ink, then Archivo text, with the protocol phrase in ink-2 (hidden under 720px). On load, one 18x12px orange packet with an ink border translates across once (2.4s, ease-out, transform only) and fades; disabled under reduced motion.

### Pins (primary actions)
- **Pin pad:** paper, 1.5px ink border, Archivo 700 label over a smaller ink-2 detail, min-width 13rem, joined to the die by a 26px lead.
- **Primary pin (CV):** ink fill, paper text, taller padding, 4px lead. Hover: signal fill with ink text.
- **Secondary pins:** hover to signal-tint fill and signal border.
- **Mobile:** pins precede the die on a left rail; secondary pins lay label and detail in a single row.

### Thread Tag and Section Code
Mono identifiers that cross-reference the chip: a die-tint tag atop each thread rail ("Core 0") that turns signal-tint when the thread is the URL target, and a die-ink code at the right end of section heads ("Cores 0-2"). Both must name a real block on the figure.

### Sub-figures
Paper box, 1.5px ink border, 1rem padding, SVG drawn with the same ink/tint/signal vocabulary (1.5px edges, 2px hot edges, Archivo state letters), caption in Fig. n. form. Bar charts: 20px tracks with a soft midline, die-blue fills with ink borders, mono values right-aligned; muted bars are hatched. Pipeline stages: die-tint boxes linked by ink connectors with drawn arrowheads.

### Buttons (off-chip)
Only in the ink footer. Square, 1.5px paper border, Archivo 600, padding 0.7rem 1.15rem. Primary is paper-filled; all hover to signal (fill for primary, border and text for secondary).

### Navigation
Sticky top bar on 94% paper with a 1px soft rule. Archivo mark (800, wdth 112) left; nav links Archivo 500 at 0.9rem with a 2px underline that appears in signal on hover. Unsticks and stacks under 720px.

### Links and Focus
Inline links keep a 1px die-blue underline (offset 0.2em) and shift to signal-ink text with a signal underline on hover. Focus is a 2px signal outline offset 3px everywhere.

## Do's and Don'ts

### Do:
- **Do** draw every new container as a square 1.5px ink box on paper or a die tint, chosen by the Fill-Means-Silicon Rule.
- **Do** seat identifiers as mono tabs across a box's top border, and only when the string is a real identifier.
- **Do** caption every figure "Fig. n." with a bold Archivo number and a serif sentence containing a real fact.
- **Do** keep orange to state, focus, selection, and the active path; use signal-ink for orange text on paper.
- **Do** use the single ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)) at 160-220ms for state, and animate motion through transform only.
- **Do** honor prefers-reduced-motion by removing the packet and transitions.

### Don't:
- **Don't** round corners or add drop shadows at rest.
- **Don't** set prose, headings, or labels in JetBrains Mono.
- **Don't** use orange as a static fill, heading color, or background wash.
- **Don't** add uppercase tracked labels above headings; the only uppercase tracked text is the course-group column head in Education.
- **Don't** revert to the headshot-left, bio-right, news-list academic layout.
