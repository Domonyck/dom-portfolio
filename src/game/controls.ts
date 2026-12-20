import { sections } from "./sections";

const get = (id: string) => document.getElementById(id)!;
const moves = [
  ...document.querySelectorAll<HTMLButtonElement>(".moves button"),
];
const tabs = [...document.querySelectorAll<HTMLButtonElement>("[role=tab]")];
const expand = get("expand");
const mobile = window.matchMedia("(max-width: 850px)");
const number = (n: number) => String(n).padStart(2, "0");
let turn = 1;

function select(index: number, play = false) {
  sections.forEach(({ id }, i) => {
    const active = index === i;
    get("detail-" + id).hidden = get("brief-" + id).hidden = !active;
    moves[i].setAttribute("aria-pressed", String(active));
    tabs[i].setAttribute("aria-selected", String(active));
    tabs[i].tabIndex = active ? 0 : -1;
  });
  get("details").scrollTop = 0;
  get("counter").textContent =
    number(index + 1) + " / " + number(sections.length);
  get("dialogue").textContent = play
    ? sections[index].response
    : "What do you want to know?";
  if (play) get("turn").textContent = "Turn " + number(++turn);
}

function setExpanded(open: boolean) {
  document.querySelector(".stage")!.classList.toggle("expanded", open);
  expand.setAttribute("aria-expanded", String(open));
  expand.setAttribute(
    "aria-label",
    open ? "Restore game and details" : "Expand details",
  );
  if (mobile.matches)
    (open ? expand : get("battle")).scrollIntoView({ block: "start" });
}
expand.onclick = () =>
  setExpanded(expand.getAttribute("aria-expanded") !== "true");
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    expand.getAttribute("aria-expanded") === "true"
  ) {
    setExpanded(false);
    expand.focus({ preventScroll: true });
  }
});

function bind(buttons: HTMLButtonElement[], game: boolean) {
  buttons.forEach((button, i) => {
    button.onclick = () => {
      select(i, game);
      if (game && mobile.matches) {
        get("details").focus({ preventScroll: true });
        document.querySelector("aside")!.scrollIntoView({ block: "nearest" });
      }
    };
    button.onkeydown = (event) => {
      const delta: Record<string, number> = {
        ArrowRight: 1,
        ArrowLeft: -1,
        ArrowDown: game ? 2 : 1,
        ArrowUp: game ? -2 : -1,
      };
      if (!(event.key in delta)) return;
      event.preventDefault();
      const next = (i + delta[event.key] + buttons.length) % buttons.length;
      buttons[next].focus();
      if (!game) select(next);
    };
  });
}
bind(moves, true);
bind(tabs, false);
document
  .querySelectorAll<HTMLButtonElement>("[data-projects]")
  .forEach((button) => {
    button.onclick = () => {
      select(sections.findIndex((topic) => topic.id === "projects"));
      get("details").focus();
    };
  });
