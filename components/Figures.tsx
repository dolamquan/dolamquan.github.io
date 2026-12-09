// Small textbook-style figures for each research thread. Data is from the CV.

type Arrow = { d: string; label: string; x: number; y: number; anchor?: "start" | "middle" | "end"; hot?: boolean };

const NODES = [
  { id: "E", x: 80, y: 60 },
  { id: "M", x: 300, y: 60 },
  { id: "I", x: 80, y: 200 },
  { id: "S", x: 300, y: 200 },
] as const;

const ARROWS: Arrow[] = [
  { d: "M80 172 L80 90", label: "read miss, no sharers", x: 90, y: 136 },
  { d: "M108 60 L270 60", label: "silent write (race fixed)", x: 189, y: 48, anchor: "middle", hot: true },
  { d: "M108 200 L270 200", label: "read miss, sharers", x: 189, y: 190, anchor: "middle" },
  { d: "M300 172 L300 90", label: "RFO upgrade", x: 290, y: 136, anchor: "end" },
  { d: "M282 222 L216 270", label: "remote write", x: 262, y: 262, anchor: "start", hot: true },
  { d: "M164 270 L98 222", label: "re-reference", x: 118, y: 262, anchor: "end", hot: true },
];

export function MesiFigure() {
  return (
    <figure className="subfig">
      <svg
        viewBox="0 0 380 330"
        className="subfig__svg"
        role="img"
        aria-labelledby="fig2-title"
      >
        <title id="fig2-title">
          MESI state diagram with the added I_prev state: a block invalidated by another core moves to I_prev, so a later
          miss on it is not scored as a bad eviction.
        </title>
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" />
          </marker>
          <marker id="ah-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--signal)" />
          </marker>
        </defs>
        {ARROWS.map((a) => (
          <g key={a.label}>
            <path
              d={a.d}
              className={a.hot ? "sf-edge sf-edge--hot" : "sf-edge"}
              markerEnd={a.hot ? "url(#ah-hot)" : "url(#ah)"}
            />
            <text x={a.x} y={a.y} textAnchor={a.anchor ?? "start"} className="sf-label">
              {a.label}
            </text>
          </g>
        ))}
        {NODES.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="27" className="sf-node" />
            <text x={n.x} y={n.y + 7} textAnchor="middle" className="sf-state">
              {n.id}
            </text>
          </g>
        ))}
        <g>
          <circle cx="190" cy="290" r="30" className="sf-node sf-node--hot" />
          <text x="190" y="297" textAnchor="middle" className="sf-state">
            I<tspan className="sf-sub" dy="5">prev</tspan>
          </text>
        </g>
      </svg>
      <figcaption className="subfig__cap">
        <span className="fig-no">Fig. 2.</span> The coherence states rl_mesi learns from. The added state, I<sub>prev</sub>,
        marks blocks taken away by another core&apos;s write, so the policy is not punished for misses it did not cause.
      </figcaption>
    </figure>
  );
}

const BARS = [
  { label: "Statement recall", value: 94.3, note: "best models" },
  { label: "Precision", value: 95.6, note: "best models" },
  { label: "Justification agreement, merged scoring", value: 48.3, note: "before audit", muted: true },
  { label: "Justification agreement, per-source scoring", value: 53.1, note: "after audit" },
];

export function BenchmarkFigure() {
  return (
    <figure className="subfig">
      <dl className="bars">
        {BARS.map((b) => (
          <div key={b.label} className={`bar${b.muted ? " bar--muted" : ""}`}>
            <dt className="bar__label">
              {b.label} <span className="bar__note">{b.note}</span>
            </dt>
            <dd className="bar__track">
              <span className="bar__fill" style={{ width: `${b.value}%` }} />
              <span className="bar__value">{b.value.toFixed(1)}%</span>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="subfig__cap">
        <span className="fig-no">Fig. 3.</span> Four frontier LLMs, 50 human-annotated stories, 1,049 source rows,
        repeated runs (≤1.8-point standard deviation). Fixing the evaluator moved agreement; it did not change the model
        ranking.
      </figcaption>
    </figure>
  );
}

const KITE_STAGES = [
  { head: "Kite feed", body: "17 API routes, opaque backend, no body text" },
  { head: "Crawl", body: "article HTML from source links" },
  { head: "Annotate", body: "LLM sourcing labels, cached prompt prefix" },
  { head: "Store", body: "SQLite sourcing scores" },
  { head: "Rerank", body: "hooks keep Kite's citation mapping" },
];

function Lane({ title, stages }: { title: string; stages: { head: string; body: string }[] }) {
  return (
    <div className="lane">
      <p className="lane__title">{title}</p>
      <ol className="lane__stages">
        {stages.map((s) => (
          <li key={s.head} className="stage">
            <span className="stage__head">{s.head}</span>
            <span className="stage__body">{s.body}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PipelineFigure() {
  return (
    <figure className="subfig">
      <Lane title="Markkula Center: sourcing-ethics reranking" stages={KITE_STAGES} />
      <figcaption className="subfig__cap">
        <span className="fig-no">Fig. 4.</span> Scoring a live news feed by how it sources: articles are crawled and
        annotated outside Kite, then reranked without breaking its citation mapping.
      </figcaption>
    </figure>
  );
}
