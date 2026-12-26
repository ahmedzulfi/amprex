const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M5 19 19 5M6 5h13v13',
  calendar: 'M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M8 2v4m8-4v4M8 15l2.5 2.5L16 12',
  stack: 'm2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  ads: 'M3 9v6l5 1 12 5V3L8 8 3 9Zm5-1v8m-3 0 1 5h4l-1-4M22 10v4',
  focus: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z',
  play: 'M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm6 5 6 4-6 4Z',
  chat: 'M6 18H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4Zm2-8 3 3 5-5',
  person: 'M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2H4Z',
  report: 'M3 3v18h18M8 17v-5m6 5V8m6 9V3',
  reply: 'M10 5 2 12l8 7v-5c6 0 9 1 12 5-1-8-4-10-12-10V5Z',
};
function icon(name) {
  return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>';
}
const socials = [
  ['Instagram','https://www.instagram.com/amprexhq/','<g fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="18" cy="6" r="1.3"/>'],
  ['LinkedIn','https://www.linkedin.com/company/amprex/','<path d="M5 2a2.35 2.35 0 1 0 0 4.7A2.35 2.35 0 0 0 5 2ZM3 8.5h4V22H3zm6.7 0h3.9v1.85h.06C14.2 9.3 15.53 8.2 17.5 8.2c4.15 0 4.9 2.7 4.9 6.23V22h-4.1v-6.72c0-1.6-.03-3.65-2.23-3.65-2.24 0-2.28 1.75-2.28 3.54V22H9.7Z"/>'],
  ['Facebook','https://www.facebook.com/people/Amprex/61593660103508/','<path d="M14.2 23V13.1h3.4l.52-3.92H14.2V6.65c0-1.15.32-1.94 1.97-1.94h2.1V1.2A27.62 27.62 0 0 0 15.2 1C12 1 9.8 2.96 9.8 6.55v2.63H6.3v3.92h3.5V23Z"/>'],
  ['YouTube','https://www.youtube.com/@smartillustration','<path fill-rule="evenodd" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 8.4v7.2l6.3-3.6Z"/>']
];
const socialLinks = socials.map(([name, href, svg]) => {
  const label = name === 'YouTube' ? 'Aseer Khan on YouTube' : 'AMPREX on ' + name;
  return '<a href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="' + label + ' (opens in a new tab)"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' + svg + '</svg></a>';
}).join('');
module.exports = {icon, socialLinks};
