import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  UserRound,
  FolderOpen,
  CodeXml,
  BriefcaseBusiness,
  Award,
  Mail,
  Gamepad2,
} from "lucide-react";
import { sections, github, opening, preview, exchange } from "./sections";
const icons = {
  about: UserRound,
  projects: FolderOpen,
  skills: CodeXml,
  experience: BriefcaseBusiness,
  certificates: Award,
  contact: Mail,
};
const projectIndex = sections.findIndex((item) => item.id === "projects");
function Field() {
  return (
    <div className="field" aria-hidden="true">
      {["Dominique", "Visitor"].map((name, i) => (
        <div key={name} className={i ? "player" : "developer"}>
          <div className="hud">
            <b>{name}</b>
            <small>{i ? "YOU" : "DEV"}</small>
            <div>
              HP <i />
            </div>
          </div>
          <div className="sprite" />
        </div>
      ))}
    </div>
  );
}
export default function Portfolio({ children }: { children: ReactNode }) {
  const [armed, arm] = useState<number | null>(null);
  const [current, select] = useState(0);
  const [turn, count] = useState(0);
  const [line, show] = useState(0);
  const [mode, setMode] = useState<"game" | "overview" | "expanded">("game");
  const overview = mode === "overview",
    expanded = mode === "expanded";
  const choices = useRef<(HTMLButtonElement | null)[]>([]);
  const switcher = useRef<HTMLButtonElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const lines = turn ? exchange(current) : opening;
  const talking = armed === null && line < lines.length - 1;
  const message = armed === null ? lines[line] : preview(sections[armed].title);
  useEffect(() => {
    if (!talking || mode !== "game") return;
    const timer = setTimeout(() => show(line + 1), turn ? 2400 : 1800);
    return () => clearTimeout(timer);
  }, [talking, mode, line, turn]);
  function choose(i: number) {
    if (armed !== i) {
      arm(i);
      return;
    }
    select(i);
    count((t) => t + 1);
    arm(null);
    show(0);
    reader.current?.scrollTo(0, 0);
    if (window.matchMedia("(max-width: 800px)").matches)
      document.querySelector(".dialog")?.scrollIntoView({ block: "start" });
  }
  function change(next: typeof mode) {
    setMode(next);
    requestAnimationFrame(() => {
      reader.current?.scrollTo(0, 0);
      if (next === "expanded") window.scrollTo(0, 0);
      if (expanded)
        document.querySelector("aside")?.scrollIntoView({ block: "nearest" });
      if (next === "overview" || overview) {
        window.scrollTo(0, 0);
        switcher.current?.focus({ preventScroll: true });
      }
    });
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && expanded) {
        change("game");
        return;
      }
      if (mode !== "game") return;
      const index = choices.current.findIndex((b) => b === e.target);
      const offsets: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -2,
        ArrowDown: 2,
      };
      if (Object.hasOwn(offsets, e.key)) {
        e.preventDefault();
        const next =
          index < 0
            ? 0
            : (index + offsets[e.key] + sections.length) % sections.length;
        arm(next);
        choices.current[next]?.focus();
      } else if (e.key === "Enter" || e.key === " ") {
        if (index >= 0 && e.repeat) e.preventDefault();
        if (index >= 0 && talking && e.key === " ") {
          e.preventDefault();
          if (!e.repeat) show(line + 1);
          return;
        }
        if (e.target === document.body) {
          e.preventDefault();
          if (!e.repeat) {
            if (talking) show(line + 1);
            else {
              choices.current[0]?.focus();
              arm(0);
            }
          }
        }
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mode, line, talking]);
  return (
    <div className={mode} data-active={sections[current].id}>
      <header hidden={expanded}>
        <h1>
          <svg
            aria-hidden="true"
            width="34"
            viewBox="0 0 11 8"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M2 0h1v1H2zm6 0h1v1H8zM3 1h1v1h3V1h1v1h1v1h1v1h1v3h-1V5H9v2H2V5H1v2H0V4h1V3h1V2h1zm0 3v1h1V4zm4 0v1h1V4zM2 7h2v1H2zm5 0h2v1H7z"
            />
          </svg>
          Domonyck
        </h1>
        <nav>
          <a href={github}>
            GitHub <ArrowUpRight />
          </a>
          <button
            ref={switcher}
            className="pill"
            onClick={() => change(overview ? "game" : "overview")}
          >
            {overview ? (
              <>
                <ArrowLeft /> Back to game
              </>
            ) : (
              <>
                Portfolio overview <ArrowDown />
              </>
            )}
          </button>
        </nav>
      </header>
      <div className="stage">
        <section
          className="battle"
          hidden={overview || expanded}
          aria-label="Portfolio game"
        >
          <div className="label">
            <Gamepad2 /> Battle menu{" "}
            <span>Turn {String(turn).padStart(2, "0")}</span>
          </div>
          <Field key={turn} />
          <button
            className="dialog"
            aria-disabled={!talking}
            onClick={() => talking && show(line + 1)}
          >
            <span aria-live="polite">
              <span key={message}>{message}</span>
            </span>
            {talking && <b aria-hidden="true">▼</b>}
          </button>
          <div className="moves">
            {sections.map(({ id, title }, i) => {
              const Icon = icons[id];
              return (
                <button
                  key={id}
                  ref={(el) => {
                    choices.current[i] = el;
                  }}
                  aria-pressed={armed === i}
                  aria-controls="details"
                  onClick={() => choose(i)}
                >
                  <Icon />
                  {title}
                  {armed === i && <small>Confirm</small>}
                </button>
              );
            })}
          </div>
        </section>
        <aside aria-label="Portfolio details" id="details">
          <div className="label" hidden={overview}>
            <span aria-live="polite">{sections[current].title}</span>
            <button
              aria-label={expanded ? "Collapse details" : "Expand details"}
              aria-expanded={expanded}
              onClick={() => change(expanded ? "game" : "expanded")}
            >
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </button>
          </div>
          <div
            className="reader"
            ref={reader}
            tabIndex={overview ? undefined : 0}
          >
            {overview && (
              <div className="hero">
                <img src="/game/portrait.svg" alt="" />
                <strong>Hi, I’m Dominique.</strong>
                <p>Software developer</p>
                <a href="#summary" className="pill">
                  Explore my work <ArrowDown />
                </a>
              </div>
            )}
            <div id="summary">{children}</div>
            {!overview && current === 0 && (
              <button
                className="pill"
                onClick={() => {
                  if (expanded) change("game");
                  choose(projectIndex);
                  requestAnimationFrame(() =>
                    choices.current[projectIndex]?.focus(),
                  );
                }}
              >
                {armed === projectIndex
                  ? "Confirm projects"
                  : "Preview projects"}{" "}
                <ArrowRight />
              </button>
            )}
            {overview && (
              <footer>
                <button className="pill" onClick={() => change("game")}>
                  <ArrowLeft /> Back to game
                </button>
              </footer>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
