import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronDown,
  ChevronsRight,
} from "lucide-react";
import {
  sections,
  commands,
  github,
  opening,
  preview,
  exchange,
} from "./sections";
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
          <div className="platform">
            <div className="sprite" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Portfolio({
  children,
  summary,
}: {
  children: ReactNode;
  summary: ReactNode;
}) {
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
  }

  const back = useRef<HTMLButtonElement>(null);
  const seam = useRef<HTMLButtonElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState<number | null>(null);
  const cursor = point ?? commands.indexOf(armed ?? current);
  const lock = useRef(0);
  function change(next: typeof mode) {
    lock.current = performance.now() + 550;
    setPoint(null);
    setMode(next);
    if (next === "overview") scroller.current?.scrollTo(0, 0);
    const target = next === "overview" ? back : overview ? switcher : seam;
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    let total = 0,
      last = 0;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey || expanded) return;
      if (e.target instanceof Element && e.target.closest("#details")) {
        total = 0;
        return;
      }
      const now = performance.now();
      if (now < lock.current) {
        if (overview) e.preventDefault();
        return;
      }
      if (overview) return;
      if (now - last > 160 || e.deltaY <= 0) total = 0;
      last = now;
      if (e.deltaY <= 0 || Math.abs(e.deltaX) > e.deltaY) return;
      total +=
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (total >= 85) change("overview");
    }
    window.addEventListener("wheel", wheel, { passive: false });
    return () => window.removeEventListener("wheel", wheel);
  }, [mode]);
  const swipe = useRef<number | null>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && expanded) {
        change("game");
        return;
      }
      if (mode !== "game" || reader.current?.contains(e.target as Node)) return;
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
        setPoint(null);
        arm(commands[next]);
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
              arm(commands[0]);
            }
          }
        }
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mode, line, talking]);

  return (
    <div className={"portfolio " + mode} data-active={sections[current].id}>
      <div
        className="stage"
        inert={overview}
        onTouchStart={(e) => {
          swipe.current =
            mode === "game" &&
            e.touches.length === 1 &&
            !(e.target as Element).closest("#details")
              ? e.touches[0].clientY
              : null;
        }}
        onTouchCancel={() => {
          swipe.current = null;
        }}
        onTouchEnd={(e) => {
          if (
            swipe.current !== null &&
            mode === "game" &&
            performance.now() > lock.current &&
            swipe.current - e.changedTouches[0].clientY > 75
          )
            change("overview");
          swipe.current = null;
        }}
      >
        <header inert={expanded}>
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
          </nav>
        </header>
        <div className="panels">
          <section
            className="battle"
            inert={expanded}
            aria-label="Portfolio game"
          >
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
              <small>Turn {String(turn).padStart(2, "0")}</small>
            </button>
            <div
              className="moves"
              onPointerLeave={() => {
                const focus = choices.current.findIndex(
                  (el) =>
                    el === document.activeElement &&
                    el?.matches(":focus-visible"),
                );
                setPoint(focus < 0 ? null : focus);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setPoint(null);
              }}
            >
              <span
                className="selector"
                aria-hidden="true"
                style={{
                  transform:
                    "translate(" +
                    (cursor % 2) * 100 +
                    "%," +
                    Math.floor(cursor / 2) * 100 +
                    "%)",
                }}
              >
                <ChevronsRight />
              </span>
              {commands.map((i, pos) => (
                <button
                  key={i}
                  ref={(el) => {
                    choices.current[pos] = el;
                  }}
                  aria-pressed={armed === i}
                  aria-controls="details"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setPoint(pos);
                  }}
                  onFocus={() => setPoint(pos)}
                  onClick={() => choose(i)}
                >
                  {sections[i].title}
                </button>
              ))}
            </div>
          </section>
          <aside aria-label="Portfolio details">
            <button
              ref={seam}
              className="seam"
              aria-label={expanded ? "Collapse details" : "Expand details"}
              aria-controls="details"
              aria-expanded={expanded}
              onClick={() => change(expanded ? "game" : "expanded")}
            >
              <ChevronLeft />
            </button>
            <div id="details" tabIndex={0} ref={reader}>
              <span className="sr-only" aria-live="polite">
                {sections[current].title}
              </span>
              {children}
            </div>
          </aside>
        </div>
        <button
          className="down"
          ref={switcher}
          inert={expanded}
          aria-label="Portfolio overview"
          onClick={() => change("overview")}
        >
          <ChevronDown />
        </button>
      </div>
      <div className="reading" inert={!overview} ref={scroller}>
        <button ref={back} className="back" onClick={() => change("game")}>
          <ArrowUp /> Back to game
        </button>
        <div className="hero">
          <img src="/game/portrait.svg" alt="" />
          <strong>Hi, I’m Dominique.</strong>
          <p>Software developer</p>
          <a href="#summary" className="pill">
            Explore my work <ArrowDown />
          </a>
        </div>
        {summary}
        <footer>
          <button className="pill" onClick={() => change("game")}>
            <ArrowUp /> Back to game
          </button>
        </footer>
      </div>
    </div>
  );
}
