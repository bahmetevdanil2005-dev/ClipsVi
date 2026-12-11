const paths = {
  projects: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 4V2.8h8V4M8 9h8M8 13h5"/>',
  library: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 7h16M8 3v16"/>',
  create: '<path d="M12 5v14M5 12h14"/>',
  news: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1 1.9-2 2-1.9-1.1-.1-.1a8 8 0 0 1-2 .8l-.1.1-.5 2.2h-2.8l-.5-2.2-.1-.1a8 8 0 0 1-2-.8l-.1.1L6.6 19l-2-2 1.1-1.9.1-.1a8 8 0 0 1-.8-2l-.1-.1L2.7 12l.2-2.8 2.2-.5.1-.1a8 8 0 0 1 .8-2l-.1-.1L4.8 4.6l2-2 1.9 1.1.1.1a8 8 0 0 1 2-.8l.1-.1.5-2.2h2.8l.5 2.2.1.1a8 8 0 0 1 2 .8l.1-.1 1.9-1.1 2 2-1.1 1.9-.1.1a8 8 0 0 1 .8 2l.1.1 2.2.5v2.8l-2.2.5-.1.1a8 8 0 0 1-.8 2z"/>'
};
export function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
}