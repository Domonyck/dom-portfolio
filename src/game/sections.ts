export const github = "https://github.com/Domonyck";
export const opening = [
  "A wild portfolio appeared!",
  "Dominique wants to share his work.",
  "What would you like to inspect?",
];
export const preview = (title: string) =>
  "Inspect " + title + "? Select again or press Enter.";
export const exchange = (index: number) => [
  "Visitor: " + sections[index].question,
  "Dominique: " + sections[index].response,
  opening[2],
];
export const skills = [
  "Python",
  "OpenCV",
  "C",
  "JavaScript",
  "HTML",
  "CSS",
  "Astro",
  "Tailwind CSS",
];
export const projects = [
  {
    name: "Manuscript Transcript Translator",
    repo: "Manuscript-Transcript-Translator",
    text: "A Python and OpenCV pipeline for cleaning up scanned Spanish manuscripts, recognizing text and translating it into English.",
  },
  {
    name: "ChainLinkOS",
    repo: "ChainLinkOS",
    text: "A two-player word game in C. A central server checks each move and keeps both players in sync.",
  },
];
export const sections = [
  {
    id: "about",
    title: "About Me",
    response: "I build software for scans, games and the web.",
    summary:
      "I’m a software developer interested in computer vision, network programming and web development.",
    question: "Who are you?",
  },
  {
    id: "projects",
    title: "Projects",
    response: "Try my manuscript translator or ChainLinkOS.",
    summary: "Explore my projects on GitHub.",
    question: "What have you built?",
  },
  {
    id: "skills",
    title: "Skills",
    response: "Python, OpenCV and C are my go-to tools.",
    summary: "The tools and languages behind my projects.",
    question: "What tools do you use?",
  },
  {
    id: "experience",
    title: "Work Experience",
    response: "I haven’t added my work history yet.",
    summary: "No work experience entries published yet.",
    question: "Where have you worked?",
  },
  {
    id: "certificates",
    title: "Certificates",
    response: "I haven’t posted any certificates yet.",
    summary: "No certificates published yet.",
    question: "Any certificates?",
  },
  {
    id: "contact",
    title: "Contact Me",
    response: "You can find me on GitHub as @Domonyck.",
    summary: "Find me on GitHub as @Domonyck.",
    question: "How can I reach you?",
  },
] as const;

export const commands = [
  "about",
  "certificates",
  "experience",
  "skills",
  "projects",
  "contact",
].map((id) => sections.findIndex((s) => s.id === id));
