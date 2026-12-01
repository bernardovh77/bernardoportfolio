import type { Localized } from "./i18n";

/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR CONTENT
 *  Everything below is placeholder text. Edit it here and the
 *  whole site updates. Each text has an English (en) and a
 *  Portuguese (pt) version.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Bernardo",
  handle: "bernardovh77",
  role: {
    en: "Developer in training",
    pt: "Desenvolvedor em formação",
  } satisfies Localized,
  status: {
    en: "Open to internships",
    pt: "Aberto a estágios",
  } satisfies Localized,
  intro: {
    en: "Hi, and welcome! This is my portfolio, a laid-back place where you can get to know a little more about me and the things I like. Stay as long as you want, and don't forget to enjoy the vibe.",
    pt: "Olá, seja bem-vindo! Este é o meu portfólio, um lugar tranquilo onde você pode conhecer um pouco mais sobre mim e sobre os meus gostos. Fique o tempo que quiser e não se esqueça de curtir a vibe.",
  } satisfies Localized,
  bio: [
    {
      en: "I'm a Computer Science student, and since high school I've been learning concepts and finding out how much I enjoy programming and the many possibilities that algorithms open up. Today I use my degree to push my learning further and put everything into practice, both in university projects and in my personal project, and I'm looking for my first internship.",
      pt: "Sou estudante de Ciência da Computação e, desde o ensino médio, venho aprendendo conceitos e descobrindo o meu gosto pela programação e pelas diversas possibilidades que os algoritmos oferecem. Hoje uso o curso para impulsionar o meu aprendizado e colocar tudo em prática, tanto em projetos da faculdade quanto no meu projeto pessoal, e estou em busca do meu primeiro estágio.",
    },
  ] satisfies Localized[],
  base: { en: "Brazil", pt: "Brasil" } satisfies Localized,
  languages: {
    en: "Portuguese, English",
    pt: "Português, inglês",
  } satisfies Localized,
};

export const links = {
  email: "bernardovh77@gmail.com",
  github: "https://github.com/bernardovh77",
  linkedin: "https://www.linkedin.com/in/bernardo-vieira-de-souza-halabi/",
};

/**
 * Background music. Files live in public/music/ (change `src` to use
 * another one). If the main file is missing, the player hides itself.
 * Title and artist can be plain text, or { en, pt } to translate them.
 */
export type Track = {
  src: string;
  title: string | Localized;
  artist: string | Localized;
  /** Optional: link to the track page, shown on the title (some licenses require it) */
  link: string;
  /** Playback volume, from 0 to 1 */
  volume: number;
};

/** Plays on the surface districts. */
export const music: Track = {
  src: "/music/theme.mp3",
  title: "Night Transit",
  artist: { en: "Original soundtrack", pt: "Trilha sonora original" },
  link: "",
  volume: 0.35,
};

/**
 * Redline's own song. It has none for now, so the music fades out while you're
 * on the track and comes back when you leave. To give it one, put the file in
 * public/music/, set `src` and fill in the title and artist: the two songs
 * will cross-fade when you travel.
 */
export const redlineMusic: Track = {
  src: "",
  title: "",
  artist: "",
  link: "",
  volume: 0.35,
};

/** Skill tiers: 1 = learning, 2 = comfortable, 3 = daily driver */
export type Tier = 1 | 2 | 3;

export type SkillGroup = {
  id: string;
  title: Localized;
  skills: { name: string; tier: Tier }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", pt: "Frontend" },
    skills: [
      { name: "HTML & CSS", tier: 3 },
      { name: "JavaScript", tier: 2 },
      { name: "TypeScript", tier: 1 },
      { name: "React", tier: 1 },
      { name: "Next.js", tier: 1 },
      { name: "Tailwind CSS", tier: 1 },
      { name: "Three.js", tier: 1 },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend", pt: "Backend" },
    skills: [
      { name: "Java", tier: 3 },
      { name: "C", tier: 3 },
      { name: "Node.js", tier: 2 },
      { name: "REST APIs", tier: 2 },
      { name: "Python", tier: 2 },
      { name: "SQL", tier: 2 },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", pt: "Ferramentas" },
    skills: [
      { name: "Git & GitHub", tier: 3 },
      { name: "Vim", tier: 3 },
      { name: "Linux / WSL", tier: 3 },
      { name: "VS Code", tier: 2 },
      { name: "Vercel", tier: 2 },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
 *  REDLINE (the racing district)
 *  Its page is one lap of the circuit, with the project on the dyno.
 * ───────────────────────────────────────────────────────────── */

/**
 * The project on the dyno: the one you're building right now.
 * Update `stages` and `updated` as it moves along.
 */
export const revBench = {
  title: "REV-BENCH",
  repo: "https://github.com/bernardovh77/REV-BENCH",
  status: { en: "In development", pt: "Em desenvolvimento" } satisfies Localized,
  updated: { en: "November 2026", pt: "novembro de 2026" } satisfies Localized,
  summary: {
    en: "A combustion engine test bench, built as a desktop app: Windows first, then macOS and Linux. Pick an engine, change its displacement, compression, cams, headers and exhaust, and hear and see the difference in real time. The sound comes from a physics simulation of the gas moving through the engine, not from recordings.",
    pt: "Uma bancada de testes de motores a combustão, feita como app de desktop: primeiro para Windows, depois para macOS e Linux. Escolha um motor, mude cilindrada, compressão, comandos, coletores e escape, e ouça e veja a diferença em tempo real. O som vem de uma simulação física do gás passando pelo motor, não de gravações.",
  } satisfies Localized,
  /** Roadmap stages done (some with a part still open), out of the ones needed for the first release */
  stages: { done: 105, total: 149 },
  next: {
    en: "Next up: a professional exhaust with every part modelled, and the sound matched to a real car's recording",
    pt: "Próximo passo: um escape profissional, com cada peça modelada, e o som comparado à gravação de um carro de verdade",
  } satisfies Localized,
  /** The roadmap's phases, in order; `current` is the one being worked on */
  phases: [
    { en: "Desktop app", pt: "App de desktop" },
    { en: "Real-engine sound", pt: "Som de motor real" },
    { en: "3D engine", pt: "Motor em 3D" },
    { en: "Turbo", pt: "Turbo" },
    { en: "Knock and limits", pt: "Detonação e limites" },
    { en: "More engines", pt: "Mais motores" },
    { en: "Release", pt: "Lançamento" },
  ] satisfies Localized[],
  current: 1,
  /** What already works */
  today: [
    {
      en: "Seven engines ready to play: inline-4, inline-6, cross-plane and flat-plane V8, a boxer four, a Ferrari 458 Italia and my own VW Polo 1.0 TSI, each with a researched exhaust.",
      pt: "Sete motores prontos: 4 em linha, 6 em linha, V8 cross-plane e flat-plane, um boxer de quatro, uma Ferrari 458 Italia e o meu próprio VW Polo 1.0 TSI, cada um com um escape pesquisado.",
    },
    {
      en: "The engine running live in the app: start it, idle, and rev it with the keyboard or a game controller, with live gauges and a dyno.",
      pt: "O motor rodando ao vivo no app: dê a partida, deixe em marcha lenta e acelere pelo teclado ou por um controle, com instrumentos ao vivo e um dinamômetro.",
    },
    {
      en: "An editor for the engine, intake and exhaust, with layouts from inline engines up to eight cylinders to V16s, and builds saved by name.",
      pt: "Um editor de motor, admissão e escape, com configurações que vão de motores em linha de até oito cilindros a V16, e montagens salvas com nome.",
    },
    {
      en: "Sound from the physics: pressure waves in the pipes, a rev limiter with a 2-step, leaks and cutouts in the exhaust, all heard from wherever you stand around the car.",
      pt: "Som vindo da física: ondas de pressão nos tubos, corte de giro com 2-step, vazamentos e válvulas no escape, tudo ouvido de onde você estiver em volta do carro.",
    },
    {
      en: "402 native tests, run on Windows and Linux on every push.",
      pt: "402 testes nativos, rodando no Windows e no Linux a cada push.",
    },
  ] satisfies Localized[],
  /** On the dyno: the simulation's peaks (rb_cli dyno, 2026-12-01) against the real engines' published ones */
  dyno: [
    {
      engine: { en: "2.0 L inline-4", pt: "2.0 L 4 em linha" },
      real: "Toyota 1AZ-FE",
      torque: [181, 190],
      power: [104, 108],
    },
    {
      engine: { en: "3.0 L inline-6", pt: "3.0 L 6 em linha" },
      real: "BMW M54B30",
      torque: [289, 300],
      power: [157, 170],
    },
    {
      engine: { en: "2.0 L flat-4", pt: "2.0 L boxer 4" },
      real: "Subaru FB20",
      torque: [181, 196],
      power: [105, 110],
    },
  ] satisfies {
    engine: Localized;
    real: string;
    torque: [number, number];
    power: [number, number];
  }[],
  stack: ["C11", "miniaudio", "Electron", "Svelte", "TypeScript"],
};

export type JourneyEntry = {
  id: string;
  year: string;
  title: Localized;
  text: Localized;
  /** Marks the entry that is still ahead */
  upcoming?: boolean;
};

export const journey: JourneyEntry[] = [
  {
    id: "first-code",
    year: "2024",
    title: { en: "First interactions with code", pt: "Primeiros contatos com código" },
    text: {
      en: "Tutorials, tiny experiments and a lot of trial and error.",
      pt: "Tutoriais, pequenos experimentos e muita tentativa e erro.",
    },
  },
  {
    id: "first-programs",
    year: "2025",
    title: { en: "First programs", pt: "Primeiros programas" },
    text: {
      en: "Small programs written from start to finish, bugs included.",
      pt: "Pequenos programas escritos do começo ao fim, com bugs e tudo.",
    },
  },
  {
    id: "university",
    year: "2026",
    title: {
      en: "Started Computer Science",
      pt: "Comecei Ciência da Computação",
    },
    text: {
      en: "Algorithms, data structures and a lot of late nights.",
      pt: "Algoritmos, estruturas de dados e muitas noites viradas.",
    },
  },
  {
    id: "portfolio",
    year: "2026",
    title: { en: "Launched this portfolio", pt: "Lancei este portfólio" },
    text: {
      en: "My first serious 3D project on the web.",
      pt: "Meu primeiro projeto sério de 3D na web.",
    },
  },
  {
    id: "internship",
    year: "2027",
    title: { en: "First internship", pt: "Primeiro estágio" },
    text: {
      en: "Looking for a team where I can learn fast and ship real things.",
      pt: "Procurando um time onde eu possa aprender rápido e entregar coisas reais.",
    },
    upcoming: true,
  },
];
