import { url } from './site';

type Link = { label: string; href: string };

export const projects: { name: string; year: number; text: string; links?: Link[] }[] = [
  {
    name: 'VRP Optimization System',
    year: 2026,
    text: 'Plans vehicle routes under operational constraints, using metaheuristics and search algorithms. Python and PostgreSQL.',
    // links: [{ label: 'Code', href: 'https://github.com/...' }],
  },
  {
    name: 'MINI-ML-LIB',
    year: 2026,
    text: 'A small machine learning library I wrote from scratch in Python to understand the maths behind the algorithms.',
  },
  {
    name: 'RFP agent',
    year: 2026,
    text: 'Collects public requests for proposals, scores them with an LLM and emails the relevant ones to the team. Built with n8n at WAOUH MONDE.',
    links: [{ label: 'Post', href: url('/blog/osint-agent-n8n/') }],
  },
  {
    name: 'Audio to image',
    year: 2025,
    text: 'Turns an audio recording into a generated image. Built during my internship at HOMINTEC.',
  },
];

// The section appears on the page as soon as there is one link here.
export const favoriteLinks: { name: string; href: string; why?: string }[] = [
  // { name: 'Site name', href: 'https://...', why: 'Why I keep going back to it.' },
];

// Same for quotes.
export const quotes: { text: string; author: string }[] = [
  // { text: '...', author: '...' },
];

// "image" is a file name in src/assets/certs/, "logos" are in src/assets/logos/ (the first one goes on top).
export const certificates = [
  { name: 'Aspire Leaders Program', issuer: 'Aspire Institute', date: 'Sep 2026', image: 'cert2.jpg', logos: ['aspire.png'] },
  { name: 'Intro to Project Management', issuer: 'IBM, Coursera', date: 'Jun 2026', image: 'cert4.jpg', logos: ['ibm.svg', 'coursera.svg'] },
  { name: 'Excel Fundamentals for Data Analysis', issuer: 'Macquarie, Coursera', date: 'Jun 2026', image: 'cert6.jpg', logos: ['excel.svg', 'coursera.svg'] },
];
