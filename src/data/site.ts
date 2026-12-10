import { existsSync } from 'node:fs';

// GitHub Pages serves the site from a subfolder (/yves.akoto/): every internal link goes through url().
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
// The current page's path without that subfolder, e.g. '/blog/'.
export const pagePath = (pathname: string) => url('/') === '/' ? pathname : pathname.slice(url('').length) || '/';

export const name = 'Yves AKOTO';

// Opens a new Gmail message in the browser.
export const emailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=akotchaye07@gmail.com';

export const contacts = [
  { label: 'Email (opens Gmail)', icon: 'envelope', href: emailUrl },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/yvesgodson' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/yves-akoto' },
  { label: 'RSS feed', icon: 'rss', href: url('/rss.xml') },
];

// The CV button appears by itself once public/cv.pdf exists.
export const hasCv = existsSync('public/cv.pdf');

export const nav = [
  { label: 'About', href: url('/') },
  { label: 'Blog', href: url('/blog/') },
  { label: 'Misc.', href: url('/misc/') },
];

export const formatDay = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit', timeZone: 'UTC' });
export const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
export const readingTime = (text = '') => Math.ceil(text.trim().split(/\s+/).length / 200);
