// The one app-status source for the portfolio. Change one status here and every chip and status word follows.
// Mirrors apexpaths.co (FINSTRIDE and CERTIFORGE free to use, DATAPULSE and ACTUVISTA coming soon).
export type Status = 'free-to-use' | 'coming-soon' | 'free-to-download';
export const apps: Record<string, Status> = {
  finstride: 'free-to-use',
  certiforge: 'free-to-use',
  datapulse: 'coming-soon',
  actuvista: 'coming-soon',
};
const chip: Record<Status, string> = { 'free-to-use': 'Free to use', 'coming-soon': 'Coming soon', 'free-to-download': 'Free to download' };
const words: Record<Status, string> = { 'free-to-use': '', 'coming-soon': ' (coming soon)', 'free-to-download': '' };

/** Fill the status slots of a ported mock-up page at build time (works with JS off). */
export function stamp(html: string): string {
  return html
    .replace(/(<span class="part" data-part="chip" data-app="([a-z]+)">)<span class="chip [^"]*">[^<]*<\/span>(<\/span>)/g,
      (_m, open, app, close) => `${open}<span class="chip s-${apps[app]}">${chip[apps[app]]}</span>${close}`)
    .replace(/(<span class="part" data-part="statusWords" data-app="([a-z]+)">)[^<]*(<\/span>)/g,
      (_m, open, app, close) => `${open}${words[apps[app]]}${close}`);
}
