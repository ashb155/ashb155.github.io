export interface ExperienceItem {
  id: string;
  moveNotation: string;
  phase: string;
  piece: 'k' | 'n' | 'r' | 'b';
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  logos?: Array<{
    src: string;
    alt: string;
    wide?: boolean;
  }>;
  link?: {
    label: string;
    url: string;
  };
  secondaryLinks?: Array<{
    label: string;
    url: string;
  }>;
}

export interface SkillGroup {
  square: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface LeadershipItem {
  square: string;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface ChessPuzzle {
  id: string;
  title: string;
  subtitle: string;
  fen: string;
  solutionSan: string;
  hint: string;
}

export const PROFILE = {
  name: 'Ashutosh Bhat',
  initials: 'AB',
  headline: 'Engineering on-device Indic AI, mobile systems & open source.',
  subheadline:
    'Cofounder at Uktam.ai, Wikimedia Scribe contributor, and ECE undergraduate at NIT Warangal — approaching software architecture with the calculation of a competitive chess player.',
  location: 'Bengaluru, Karnataka, India',
  campusLocation: 'NIT Warangal, Telangana',
  email: 'b.ashutosh198@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashb06/',
  github: 'https://github.com/ashb155',
  twitter: 'https://x.com/ash_b06',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=ai.uktam',
};

export const METRICS = [
  { label: 'Venture', value: 'Uktam.ai', note: 'Live on Google Play' },
  { label: 'Open Source', value: 'Wikimedia', note: 'Scribe Ecosystem' },
  { label: 'SIH 2025', value: 'Top 1,500', note: 'Out of 1.4L+ teams' },
  { label: 'Education', value: 'NITW ’28', note: 'BTech ECE' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'uktam',
    moveNotation: '1. e4',
    phase: 'Current Initiative',
    piece: 'k',
    company: 'Uktam.ai',
    role: 'Cofounder',
    period: 'June 2026 – Present',
    location: 'Bengaluru, Karnataka',
    summary:
      'Building on-device and offline Indic AI edge software so regional language intelligence runs fast, private, and reliable without constant cloud connectivity.',
    highlights: [
      'Architecting on-device and offline Indic AI edge software integrating models from Sarvam and AI4Bharat.',
      'Shipped to production and publicly available on the Google Play Store.',
    ],
    stack: ['Edge AI', 'Sarvam', 'AI4Bharat', 'Android', 'Offline Inference'],
    logos: [{ src: '/logos/uktam.png', alt: 'Uktam.ai logo' }],
    link: {
      label: 'Google Play',
      url: 'https://play.google.com/store/apps/details?id=ai.uktam',
    },
    secondaryLinks: [
      {
        label: 'LinkedIn',
        url: 'https://in.linkedin.com/company/uktam-ai',
      },
    ],
  },
  {
    id: 'scribe',
    moveNotation: '2. Nf3',
    phase: 'Open Source',
    piece: 'n',
    company: 'Scribe — Wikimedia Foundation',
    role: 'Open Source Contributor',
    period: 'March 2026 – Present',
    location: 'Remote',
    summary:
      'Contributing features, tooling, and bug fixes across Scribe’s open-source mobile and linguistic data pipelines in collaboration with Wikimedia mentors.',
    highlights: [
      'Began open-source journey by actively contributing to the Scribe ecosystem as part of contributions for my Google Summer of Code 2026 proposed application.',
      'Consistently recognized by project mentors with positive feedback for driving development, building new features, and resolving issues across both Scribe-Android and Scribe-Data repositories.',
    ],
    stack: ['Kotlin', 'Python', 'Scribe-Android', 'Scribe-Data', 'Open Source'],
    logos: [
      { src: '/logos/scribe.png', alt: 'Scribe logo', wide: true },
      { src: '/logos/wmf.png', alt: 'Wikimedia Foundation logo' },
    ],
    link: {
      label: 'scribe-org',
      url: 'https://github.com/scribe-org',
    },
  },
  {
    id: 'bhasha',
    moveNotation: '3. Bc4',
    phase: 'Engineering',
    piece: 'b',
    company: 'Bhasha.io',
    role: 'Project Engineer',
    period: 'Nov 2025 – March 2026',
    location: 'Bengaluru, Karnataka',
    summary:
      'Designed and built an end-to-end Android conversational language companion spanning mobile client architecture, backend APIs, and multilingual speech pipelines.',
    highlights: [
      'Architected an Android-based AI language companion focused on conversational speaking and listening practice for English and Indic languages using Kotlin (client), FastAPI (backend), and Firebase (auth & real-time database).',
      'Integrated open-source AI4Bharat models (IIT Madras) and Google Cloud services to power translation, TTS, ASR, and live voice chat features.',
    ],
    stack: ['Kotlin', 'FastAPI', 'Firebase', 'AI4Bharat', 'Google Cloud', 'TTS / ASR'],
  },
];

export interface AchievementItem {
  id: string;
  event: string;
  eventUrl?: string;
  title: string;
  date: string;
  issuer: string;
  stat: string;
  description: string;
  url?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'yc-symphony',
    event: 'Y Combinator × Symphony Buildathon',
    eventUrl: 'https://www.bolna.ai/symphony/buildathon',
    title: 'Top 50 Finalist',
    date: 'November 2026',
    issuer: 'Powered by Bolna (YC F25) · Plivo & OpenAI',
    stat: 'Top 50 / 2,000+ Voice AI submissions',
    description:
      'Selected among the Top 50 out of 2,000+ Voice AI submissions for Uktam.ai — running the best of Indic Voice AI models for Automatic Speech Recognition, Translation, and Text-to-Speech completely offline on Android across 6 Indic languages.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7525893036359331840/',
  },
  {
    id: 'sih-2025',
    event: 'Smart India Hackathon 2025',
    eventUrl: 'https://www.sih.gov.in/',
    title: 'National Finalist',
    date: 'December 2025',
    issuer: 'Ministry of Education, Govt. of India',
    stat: 'Top 1,500 / 1,40,000+ Teams',
    description:
      'Selected by the Ministry of Education as one of the top 1,500 teams out of 1.4 lakh teams nationwide for an innovation helping users learn and conserve diverse Indian languages and dialects.',
  },
];

export const ACHIEVEMENT = ACHIEVEMENTS[1];

export const EDUCATION = {
  moveNotation: '5. d4',
  institution: 'National Institute of Technology, Warangal',
  shortName: 'NIT Warangal',
  location: 'Warangal, Telangana, India',
  degree: 'BTech in Electronics and Communication Engineering',
  graduation: 'Expected May 2028',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    square: 'a1–d1',
    title: 'Languages',
    subtitle: 'Core fluency across systems, mobile & data',
    items: ['Python', 'C++', 'Kotlin', 'SQL'],
  },
  {
    square: 'e1–h1',
    title: 'Frameworks, Cloud & Tools',
    subtitle: 'Production Android, APIs & infrastructure',
    items: [
      'Jetpack Compose',
      'Retrofit',
      'Room',
      'FastAPI',
      'Google Cloud',
      'Firebase',
      'Docker',
      'Git',
    ],
  },
  {
    square: 'a2–h2',
    title: 'Core Concepts',
    subtitle: 'Foundations & applied architecture',
    items: [
      'MVVM Architecture',
      'Data Structures & Algorithms',
      'Machine Learning',
      'Data Visualization',
      'DBMS',
      'Object Oriented Programming',
      'REST API',
    ],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    square: 'c6',
    organization: 'Big Data, Analytics and Consulting Cell, NITW',
    role: 'Executive Member',
    period: 'Sep 2024 – Present',
    description:
      'Organized technical workshops and fresher events, and managed and created content for club social handles to drive student engagement.',
  },
  {
    square: 'f6',
    organization: 'Innovation Garage, NITW',
    role: 'Tech Team Member',
    period: 'Aug 2025 – Present',
    description:
      'Conducted college-level innovation hackathons, technical workshops, and builder events on campus.',
  },
];

export const INTERESTS = [
  { name: 'Competitive Chess', tag: 'Prep & OTB Play', glyph: '♚' },
  { name: 'Music', tag: 'Rhythm & Listening', glyph: '♪' },
  { name: 'Animation', tag: 'Motion & Craft', glyph: '◈' },
  { name: 'Videography', tag: 'Visual Storytelling', glyph: '◎' },
];

export const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: 'backrank',
    title: 'Tactic #01 · Precision Strike',
    subtitle: 'White to move — find the forcing mate in 1.',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    solutionSan: 'Rd8#',
    hint: 'Look along the open d-file to the 8th rank.',
  },
  {
    id: 'fork',
    title: 'Tactic #02 · Royal Knight Fork',
    subtitle: 'White to move — win decisive material with the knight.',
    fen: 'r3k3/8/8/3N4/8/8/8/4K3 w q - 0 1',
    solutionSan: 'Nc7+',
    hint: 'Knights excel at attacking king and rook simultaneously.',
  },
  {
    id: 'freeplay',
    title: 'Free Board · Standard Opening',
    subtitle: 'Play any legal opening moves against the local engine.',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    solutionSan: '',
    hint: 'Click a white piece to highlight legal squares.',
  },
];
