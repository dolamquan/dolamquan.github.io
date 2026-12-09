"use client";

import { useEffect, useState } from "react";
import {
  BLOCKS,
  CAPTION_HINT_POINTER,
  CAPTION_HINT_TOUCH,
  DEFAULT_CAPTION,
  PERSON,
  type BlockId,
} from "@/lib/content";

// Sub-units drawn inside each core, like L1I/L1D in a textbook figure.
const CORE_PARTS: Partial<Record<BlockId, [string, string]>> = {
  core0: ["MESI directory", "rl_mesi policy"],
  core1: ["50-story benchmark", "Evaluator audit"],
  core2: ["Kite reranking", "Crawler opt-out audit"],
};

const TOP_ROW: BlockId[] = ["core0", "core1", "core2"];
const BOTTOM_ROW: BlockId[] = ["l2", "pubs", "io", "community"];

type BlockProps = {
  id: BlockId;
  active: BlockId | null;
  onActivate: (id: BlockId | null) => void;
  side: "top" | "bottom";
};

function DieBlock({ id, active, onActivate, side }: BlockProps) {
  const block = BLOCKS[id];
  const parts = CORE_PARTS[id];
  const isActive = active === id;
  return (
    <a
      href={block.href}
      className={`blk blk--${id} blk--${side}${isActive ? " is-active" : ""}`}
      onMouseEnter={() => onActivate(id)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(id)}
      onBlur={() => onActivate(null)}
      aria-describedby="fig1-caption"
    >
      <span className="blk__code">{block.code}</span>
      <span className="blk__label">{block.label}</span>
      <span className="blk__sub">{block.sub}</span>
      {parts && (
        <span className="blk__parts" aria-hidden="true">
          {parts.map((part) => (
            <span key={part} className="blk__part">
              {part}
            </span>
          ))}
        </span>
      )}
      <span className="blk__stub" aria-hidden="true" />
    </a>
  );
}

const PINS = [
  { key: "cv", label: "Download CV", detail: "PDF", href: PERSON.cv, primary: true, download: true },
  { key: "email", label: "Email", detail: PERSON.email, href: `mailto:${PERSON.email}`, primary: false, download: false },
  { key: "github", label: "GitHub", detail: "dolamquan", href: PERSON.github, primary: false, download: false },
  { key: "linkedin", label: "LinkedIn", detail: "do-quan0310", href: PERSON.linkedin, primary: false, download: false },
] as const;

export default function Chip() {
  const [active, setActive] = useState<BlockId | null>(null);
  const [booted, setBooted] = useState(false);
  const [touchOnly, setTouchOnly] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: none)");
    const sync = () => setTouchOnly(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooted(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const hint = touchOnly ? CAPTION_HINT_TOUCH : CAPTION_HINT_POINTER;
  const caption = active ? BLOCKS[active].caption : `${DEFAULT_CAPTION} ${hint}`;

  return (
    <figure className={`fig1${booted ? " is-booted" : ""}${active ? " has-active" : ""}`}>
      <div className="fig1__board">
        <div className="die" role="group" aria-label="Research map drawn as a multicore chip">
          <span className="die__corner die__corner--tl" aria-hidden="true" />
          <span className="bus__label" aria-hidden="true">
            <span className="bus__id">Bus</span>coherent interconnect <span className="bus__protocol">build → verify → measure</span>
          </span>
          <span className="die__corner die__corner--br" aria-hidden="true" />
          <div className="die__row die__row--top">
            {TOP_ROW.map((id) => (
              <DieBlock key={id} id={id} active={active} onActivate={setActive} side="top" />
            ))}
          </div>
          <div className="bus" aria-hidden="true">
            <span className="bus__line" />
            <span className="bus__packet" />
          </div>
          <div className="die__row die__row--bottom">
            {BOTTOM_ROW.map((id) => (
              <DieBlock key={id} id={id} active={active} onActivate={setActive} side="bottom" />
            ))}
          </div>
        </div>
        <ul className="pins" aria-label="Contact and CV">
          {PINS.map((pin) => (
            <li key={pin.key} className={`pin${pin.primary ? " pin--primary" : ""}`}>
              <span className="pin__lead" aria-hidden="true" />
              <a
                className="pin__pad"
                href={pin.href}
                {...(pin.download ? { download: "QuanDo_CV.pdf" } : {})}
                {...(pin.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="pin__label">{pin.label}</span>
                <span className="pin__detail">{pin.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <figcaption id="fig1-caption" className="fig1__caption" aria-live="polite">
        <span className="fig-no">Fig. 1.</span> {caption}
      </figcaption>
    </figure>
  );
}
