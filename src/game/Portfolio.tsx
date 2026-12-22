import {
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  memo,
  type KeyboardEvent,
} from "react";
import { ArrowLeft, Gamepad2, X } from "lucide-react";
import { sections, opening, exchange, preview } from "./sections";
import TopicContent from "./TopicContent";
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
type Scene =
  | { mode: "closed" }
  | { mode: "battle"; armed: number | null }
  | { mode: "detail" };
const Content = memo(TopicContent);
const field = <Field />;

function Dialogue({
  lines,
  active = true,
}: {
  lines: string[];
  active?: boolean;
}) {
  const [line, setLine] = useState(0);
  const more = line < lines.length - 1;
  useEffect(() => {
    if (!active || !more) return;
    const timer = window.setTimeout(() => setLine(line + 1), 2400);
    return () => window.clearTimeout(timer);
  }, [line, more, active]);
  return (
    <button
      className="dialog"
      aria-disabled={!more}
      onClick={() => more && setLine(line + 1)}
    >
      <span aria-live="polite">{lines[line]}</span>
      {more && <span aria-hidden="true">▼</span>}
    </button>
  );
}

export default function Portfolio() {
  const [scene, setScene] = useState<Scene>({ mode: "closed" });
  const [{ turn, selected }, setRound] = useState({ turn: 0, selected: 0 });
  const modal = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLDivElement>(null);

  const backdrop = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const { mode } = scene;
  const detail = mode === "detail";
  const armed = scene.mode === "battle" ? scene.armed : null;
  const topic = sections[selected];
  const back = () => setScene({ mode: "battle", armed: null });
  const close = () => setScene({ mode: "closed" });
  function focusChoice(index: number) {
    menu.current?.querySelectorAll("button")[index]?.focus();
  }
  useLayoutEffect(() => {
    const dialog = modal.current!;
    if (mode === "closed") {
      if (dialog.open) {
        dialog.close();
        trigger.current?.focus({ preventScroll: true });
      }
    } else if (mode === "battle") {
      // Native modal dialogs make the rest of the page inert.
      if (!dialog.open) dialog.showModal();
      focusChoice(selected);
    } else {
      reader.current!.scrollTop = 0;
      reader.current!.focus({ preventScroll: true });
    }
  }, [mode, selected]);

  function choose(index: number) {
    if (mode !== "battle") return;
    if (index !== armed) {
      setScene({ mode: "battle", armed: index });
      return;
    }
    setRound((previous) => ({ turn: previous.turn + 1, selected: index }));
    setScene({ mode: "detail" });
  }
  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    if (mode !== "battle" || event.altKey || event.metaKey || event.ctrlKey)
      return;
    if (event.key === "Enter" && event.repeat) {
      event.preventDefault();
      return;
    }
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowDown: 2,
      ArrowUp: -2,
    };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    const buttons = Array.from(menu.current!.querySelectorAll("button"));
    const current = buttons.indexOf(event.target as HTMLButtonElement);
    const next =
      current < 0
        ? 0
        : (current + offsets[event.key] + buttons.length) % buttons.length;
    setScene({ mode: "battle", armed: next });
    focusChoice(next);
  }
  return (
    <>
      <button
        ref={trigger}
        className="play"
        aria-haspopup="dialog"
        onClick={back}
      >
        <Gamepad2 size={20} />
        Battle mode
      </button>
      <dialog
        ref={modal}
        data-mode={mode}
        aria-labelledby={detail ? "detail-title" : "battle-title"}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={keys}
        onClick={(e) => {
          if (e.target === backdrop.current) close();
        }}
        onWheel={(e) => {
          if (
            e.target === backdrop.current &&
            !e.ctrlKey &&
            Math.abs(e.deltaY) > 2
          )
            close();
        }}
        onTouchStart={(e) => {
          // Touch targeting can snap a narrow backdrop gesture to a nearby link.
          const { clientX, clientY } = e.touches[0];
          touch.current =
            e.touches.length === 1 &&
            document.elementFromPoint(clientX, clientY) === backdrop.current
              ? clientY
              : null;
        }}
        onTouchEnd={(e) => {
          if (touch.current !== null) {
            if (e.cancelable) e.preventDefault();
            close();
          }
          touch.current = null;
        }}
        onTouchMove={(e) => {
          if (
            touch.current !== null &&
            e.touches.length === 1 &&
            Math.abs(e.touches[0].clientY - touch.current) > 32
          ) {
            touch.current = null;
            close();
          }
        }}
      >
        <div className="shade" aria-hidden="true" ref={backdrop} />
        <div className="battle-card">
          <div className="battle" inert={mode !== "battle"}>
            <div className="battle-head flex items-center justify-between">
              <h2 id="battle-title">Battle mode · Turn {turn}</h2>
              <button aria-label="Close battle" onClick={close}>
                <X />
              </button>
            </div>
            {field}
            {armed !== null ? (
              <p className="dialog" role="status">
                {preview(armed)}
              </p>
            ) : mode === "battle" && !turn ? (
              <Dialogue lines={opening} />
            ) : (
              <p className="dialog">{opening[1]}</p>
            )}
            <div className="moves grid grid-cols-2 gap-2" ref={menu}>
              {sections.map(({ id, title }, i) => (
                <button
                  key={id}
                  aria-pressed={armed === i}
                  onClick={() => choose(i)}
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
          {detail && (
            <button
              className="peek"
              onClick={back}
              aria-label="Return to Battle mode"
            >
              <span>
                <ArrowLeft size={18} />
                Battle mode
              </span>
            </button>
          )}
        </div>
        <div className="detail-card" inert={!detail}>
          <div className="detail-head">
            <button
              className="return"
              onClick={back}
              aria-label="Return to Battle mode"
            >
              <ArrowLeft size={18} />
              Battle mode
            </button>
            <span>Turn {turn}</span>
            <button aria-label="Close battle" onClick={close}>
              <X />
            </button>
          </div>
          <div
            className="reader"
            ref={reader}
            tabIndex={0}
            role="region"
            aria-labelledby="detail-title"
          >
            <h2 id="detail-title">{topic.title}</h2>
            {turn > 0 && (
              <Dialogue key={turn} active={detail} lines={exchange(selected)} />
            )}
            <Content id={topic.id} />
          </div>
        </div>
      </dialog>
    </>
  );
}
