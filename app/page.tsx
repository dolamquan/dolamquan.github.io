import fs from "node:fs";
import path from "node:path";
import Chip from "@/components/Chip";
import { BenchmarkFigure, MesiFigure, PipelineFigure } from "@/components/Figures";
import {
  BLOCKS,
  COMMUNITY,
  EDUCATION,
  INDUSTRY,
  MANUSCRIPTS,
  PROJECTS,
  PERSON,
  SKILLS,
  THREADS,
  type Entry,
  type Thread,
} from "@/lib/content";

const HEADSHOT_FILE = "headshot.jpg";
const UPDATED = "December 2026";

// Rendered at build time: the headshot plate appears once public/headshot.jpg exists.
function hasHeadshot(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", HEADSHOT_FILE));
}

const NAV = [
  { href: "#research", label: "Research" },
  { href: "#manuscripts", label: "Manuscripts" },
  { href: "#education", label: "Education" },
  { href: "#industry", label: "Industry" },
  { href: "#community", label: "Community" },
  { href: "#contact", label: "Contact" },
];

function ThreadFigure({ kind }: { kind: Thread["figure"] }) {
  if (kind === "mesi") return <MesiFigure />;
  if (kind === "benchmark") return <BenchmarkFigure />;
  return <PipelineFigure />;
}

function ThreadEntry({ thread }: { thread: Thread }) {
  const block = BLOCKS[thread.id];
  return (
    <article id={thread.id} className={`thread thread--${thread.id}`} aria-labelledby={`${thread.id}-title`}>
      <aside className="thread__margin">
        <p className="tag">{block.code}</p>
        {thread.roles.map((r) => (
          <div key={r.org} className="role">
            <p className="role__title">{r.role}</p>
            <p className="role__org">{r.org}</p>
            <p className="role__meta">{r.dates}</p>
            {r.advisor && <p className="role__meta">Advisor: {r.advisor}</p>}
          </div>
        ))}
      </aside>
      <div className="thread__body">
        <h3 id={`${thread.id}-title`} className="thread__title">
          {thread.title}
        </h3>
        <p className="question">{thread.question}</p>
        <p className="context">{thread.context}</p>
        <dl className="built">
          {thread.built.map((b) => (
            <div key={b.head} className="built__item">
              <dt>{b.head}</dt>
              <dd>{b.body}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="thread__figure">
        <ThreadFigure kind={thread.figure} />
      </div>
    </article>
  );
}

function EntryItem({ entry }: { entry: Entry }) {
  return (
    <article className="entry">
      <header className="entry__head">
        <h3 className="entry__org">{entry.org}</h3>
        <p className="entry__role">{entry.role}</p>
        <p className="entry__dates">{entry.dates}</p>
      </header>
      <ul className="entry__points">
        {entry.points.map((p) => (
          <li key={p.slice(0, 40)}>{p}</li>
        ))}
      </ul>
    </article>
  );
}

function SectionHead({ title, code, id }: { title: string; code: string; id: string }) {
  return (
    <h2 id={id} className="sec-head">
      {title} <span className="sec-head__code">{code}</span>
    </h2>
  );
}

export default function Home() {
  const headshot = hasHeadshot();
  return (
    <>
      <a className="skip" href="#research">
        Skip to research
      </a>
      <header className="top">
        <a className="top__mark" href="#">
          Quan Do
        </a>
        <nav aria-label="Sections">
          <ul className="top__nav">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="name">
          <div className="hero__head">
            <h1 id="name" className="title">
              Quan Do
            </h1>
            <p className="lede">
              Computer Science &amp; Engineering, Santa Clara University · B.S. expected June 2027 · Applying to M.S. programs in CS
            </p>
          </div>
          <Chip />
        </section>

        <section className={`about${headshot ? " about--photo" : ""}`} aria-labelledby="about-title">
          {headshot && (
            <figure className="plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/${HEADSHOT_FILE}`} alt="Portrait of Quan Do" width={480} height={600} />
              <figcaption>
                <span className="fig-no">Fig. 5.</span> The author.
              </figcaption>
            </figure>
          )}
          <div className="about__text">
            <h2 id="about-title" className="sec-head">
              About
            </h2>
            <p>
              I am an undergraduate in Computer Science and Engineering at Santa Clara University ({PERSON.status}),
              applying to M.S. programs in Computer Science. My work has a common shape. In computer architecture, I
              added cache coherence to the ChampSim simulator before asking whether coherence state can guide a learned
              replacement policy. In LLM evaluation, I audited the scoring pipeline before trusting the benchmark it
              produced. In responsible AI, I traced where a news feed&apos;s data actually comes from before proposing
              how to rank it.
            </p>
            <p className="interests">
              <span className="interests__head">Research interests.</span> {PERSON.interests}
            </p>
          </div>
        </section>

        <section className="research" aria-labelledby="research">
          <SectionHead id="research" title="Research" code="Cores 0–2" />
          {THREADS.map((t) => (
            <ThreadEntry key={t.id} thread={t} />
          ))}
        </section>

        <section className="manuscripts" aria-labelledby="manuscripts">
          <SectionHead id="manuscripts" title="Manuscripts" code="Write-back" />
          <ol className="refs">
            {MANUSCRIPTS.map((m, i) => (
              <li key={m.title} className="ref">
                <span className="ref__no">[{i + 1}]</span>
                <span className="ref__body">
                  {m.authors.map((a, j) => (
                    <span key={a}>
                      {a === "Quan Do" ? <strong>{a}</strong> : a}
                      {m.equalContribution && <sup className="ref__mark">*</sup>}
                      {j < m.authors.length - 1 ? ", " : ". "}
                    </span>
                  ))}
                  <cite>&ldquo;{m.title}.&rdquo;</cite> <em className="ref__note">{m.note}</em>
                  {m.equalContribution && (
                    <span className="ref__equal">
                      <sup className="ref__mark">*</sup>Equal contribution (co-first authors).
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="education" aria-labelledby="education">
          <SectionHead id="education" title="Education" code="Shared L2" />
          <div className="edu">
            <div className="edu__main">
              <p className="edu__school">{EDUCATION.school}</p>
              <p className="edu__degree">{EDUCATION.degree}</p>
              <p className="edu__meta">{EDUCATION.dates}</p>
              <table className="edu__facts">
                <tbody>
                  <tr>
                    <th scope="row">GPA</th>
                    <td className="num">{EDUCATION.gpa}</td>
                  </tr>
                  <tr>
                    <th scope="row">Honors</th>
                    <td>{EDUCATION.honors.join("; ")}</td>
                  </tr>
                </tbody>
              </table>
              <div className="edu__visit">
                <p className="edu__school edu__school--sub">{EDUCATION.visiting.school}</p>
                <p className="edu__degree">{EDUCATION.visiting.degree}</p>
                <p className="edu__meta">{EDUCATION.visiting.dates}</p>
                <table className="edu__facts">
                  <tbody>
                    <tr>
                      <th scope="row">GPA</th>
                      <td className="num">{EDUCATION.visiting.gpa}</td>
                    </tr>
                    <tr>
                      <th scope="row">Courses</th>
                      <td>{EDUCATION.visiting.coursework}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {EDUCATION.coursework.map((c) => (
              <div key={c.group} className="edu__courses">
                <p className="edu__group">{c.group}</p>
                <ul>
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="industry" aria-labelledby="industry">
          <SectionHead id="industry" title="Industry & projects" code="I/O" />
          <p className="entries__group">Industry experience</p>
          <div className="entries">
            {INDUSTRY.map((e) => (
              <EntryItem key={e.org} entry={e} />
            ))}
          </div>
          <p className="entries__group">Selected projects</p>
          <div className="entries">
            {PROJECTS.map((e) => (
              <EntryItem key={e.org} entry={e} />
            ))}
          </div>
        </section>

        <section className="community" aria-labelledby="community">
          <SectionHead id="community" title="Teaching & community" code="Bus agent" />
          <p className="community__lede">
            The bus agent sits on the interconnect and talks to every core. Alongside research, I spend each week
            helping other students move through the same coursework.
          </p>
          <ul className="duties">
            {COMMUNITY.map((c) => (
              <li key={c.role} className="duty">
                <p className="duty__role">{c.role}</p>
                <p className="duty__org">
                  {c.org} · {c.dates}
                </p>
                <p className="duty__figure">{c.figure}</p>
                <p className="duty__body">{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="skills" aria-labelledby="skills">
          <SectionHead id="skills" title="Technical skills" code="ISA" />
          <table className="skills__table">
            <tbody>
              {SKILLS.map((s) => (
                <tr key={s.group}>
                  <th scope="row">{s.group}</th>
                  <td>{s.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <footer id="contact" className="foot" aria-labelledby="contact-title">
        <h2 id="contact-title" className="foot__title">
          Off-chip
        </h2>
        <p className="foot__lede">
          For research conversations or questions about my work, write to{" "}
          <a className="foot__email" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
          .
        </p>
        <ul className="foot__links">
          <li>
            <a className="btn btn--primary" href={PERSON.cv} download="QuanDo_CV.pdf">
              Download CV (PDF)
            </a>
          </li>
          <li>
            <a className="btn" href={PERSON.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="btn" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="foot__meta">Santa Clara, California · Updated {UPDATED}</p>
      </footer>
    </>
  );
}
