export const github = "https://github.com/Domonyck";
export const contacts = [
  { label: "GitHub · @Domonyck", href: github },
  // { label: "Email", href: "mailto:..." },
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/..." },
  // { label: "Résumé", href: "/resume.pdf" },
];
export const profile = {
  name: "Dominique",
  handle: "Domonyck",
  role: "Software developer",
  intro:
    "I build websites and networked games, and use computer vision to read historical manuscripts.",
};
export const skills = [
  { group: "Languages", tools: ["Python", "C", "JavaScript", "HTML", "CSS"] },
  {
    group: "Libraries & frameworks",
    tools: ["OpenCV", "Astro", "Tailwind CSS"],
  },
];
export const projects = [
  {
    name: "Manuscript Transcript Translator",
    repo: "Manuscript-Transcript-Translator",
    image: "/manuscript.svg",
    tags: ["Python", "OpenCV", "OCR"],
    text: "Turns scanned Spanish manuscripts into English translations.",
    note: "The pipeline cleans up each scan before recognizing the handwriting and translating the text.",
  },
  {
    name: "ChainLinkOS",
    repo: "ChainLinkOS",
    image: "/chainlink.svg",
    tags: ["C", "Sockets", "Multiplayer"],
    text: "A two-player word-chain game for the terminal.",
    note: "A central server checks each move and keeps both players in sync as the chain grows.",
  },
];
export const certificates: { name: string; issuer: string; href: string }[] =
  [];
export const certificateEmpty = "No certificates published yet.";
export const sections = [
  {
    id: "about",
    title: "About",
    question: "Who are you?",
    response:
      "I’m Dominique. I work with computer vision, networks and the web.",
  },
  {
    id: "projects",
    title: "Projects",
    question: "What have you built?",
    response: "A manuscript translator and a word game called ChainLinkOS.",
  },
  {
    id: "skills",
    title: "Skills",
    question: "What tools do you use?",
    response: "Python, OpenCV and C are my go-to tools.",
  },
  {
    id: "certificates",
    title: "Certificates",
    question: "Do you have any certificates?",
    response: certificates.length
      ? "Here are my certificates."
      : "I haven’t posted any certificates yet.",
  },
  {
    id: "contact",
    title: "Contact",
    question: "How can I reach you?",
    response: "Find me on GitHub as @Domonyck.",
  },
] as const;
export const opening = [
  "A wild portfolio appeared!",
  "Choose a topic to ask Dominique about.",
];
export const exchange = (index: number) => [
  "Visitor: " + sections[index].question,
  "Dominique: " + sections[index].response,
];

export const preview = (index: number) =>
  "Inspect " + sections[index].title + "? Select again or press Enter.";
