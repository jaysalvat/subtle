/**
 * The demo (a film and its subtitles, downloaded on request) and the welcome window that offers it.
 * Nothing is in this repository: the addresses are build variables (.env.example). Without them there
 * is no demo button, without a promo film no film in the window; the rest works the same.
 */
import { create } from 'zustand';
import { goToCue } from '../actions';
import { t } from '../i18n';
import { nameFromUrl } from '../lib/filename';
import { newProject, showProjects, useProjects } from './projects';
import { useApp } from './store';

const env = import.meta.env;
const demo = { video: env.VITE_DEMO_VIDEO as string | undefined, subtitles: env.VITE_DEMO_SUBTITLES as string | undefined };
export const demoCredit = (env.VITE_DEMO_CREDIT as string | undefined) || null;
export const hasDemo = !!(demo.video && demo.subtitles);
const promoFile = env.VITE_PROMO_VIDEO as string | undefined;
/** The presentation film; its picture and English captions sit beside it, under the same name. */
export const promo = promoFile ? { video: promoFile, picture: promoFile.replace(/\.\w+$/, '.jpg'), captions: promoFile.replace(/\.\w+$/, '.en.vtt') } : null;

/** The download under way (bytes), null when there is none. */
export const useDemo = create<{ loading: { done: number; total: number; startedAt: number } | null }>(() => ({ loading: null }));

let abort: AbortController | null = null;
export const stopDemo = () => abort?.abort();

async function download(url: string, signal: AbortSignal, onBytes?: (done: number, total: number) => void): Promise<File> {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) throw new Error(`${res.status}`);
  const total = Number(res.headers.get('content-length')) || 0;
  const parts: BlobPart[] = [];
  let done = 0;
  const reader = res.body.getReader();
  for (;;) {
    const { done: end, value } = await reader.read();
    if (end) break;
    parts.push(value);
    done += value.byteLength;
    onBytes?.(done, total);
  }
  return new File(parts, nameFromUrl(url));
}

/** The demo project opened again (after a reload): its film is one the visitor doesn't have, only we do. */
export const isDemoVideo = (name: string) => !!demo.video && name === nameFromUrl(demo.video);

/**
 * Downloads the demo (progress in the welcome window), then opens it as a project of its own.
 * `filmOnly`: the open project is the demo, only its film is missing.
 */
export async function openDemo(filmOnly = false) {
  if (!demo.video || !demo.subtitles || abort) return;
  const mine = (abort = new AbortController());
  const startedAt = Date.now();
  useDemo.setState({ loading: { done: 0, total: 0, startedAt } });
  useApp.getState().openDialog('welcome');
  try {
    // Both first: the open project is left alone until there's something to show.
    const [video, subtitles] = await Promise.all([
      download(demo.video, mine.signal, (done, total) => useDemo.setState({ loading: { done, total, startedAt } })),
      filmOnly ? null : download(demo.subtitles, mine.signal),
    ]);
    if (subtitles) {
      await newProject();
      await useApp.getState().loadSubtitleFile(subtitles);
    }
    useApp.getState().loadVideoFile(video);
    showProjects(false);
    // On the first subtitle, not on the black picture films start with.
    const first = useApp.getState().doc?.cues[0];
    if (first && subtitles) goToCue(first.id);
    if (useApp.getState().dialog === 'welcome') useApp.getState().openDialog(null);
  } catch {
    if (!mine.signal.aborted) useApp.getState().notify(t.welcome.failed, { tone: 'warning' });
  } finally {
    abort = null;
    useDemo.setState({ loading: null });
  }
}

const SEEN_KEY = 'subtle.welcomeSeen';

/** At start, once the projects are read: `?demo` in the address opens the demo; a first visit, the welcome window. */
export function welcome() {
  const url = new URL(location.href);
  if (url.searchParams.has('demo')) {
    // Once: a reload comes back to the project, not to a new download.
    url.searchParams.delete('demo');
    history.replaceState(null, '', url);
    if (hasDemo) return void openDemo();
  }
  try {
    const seen = localStorage.getItem(SEEN_KEY);
    localStorage.setItem(SEEN_KEY, '1');
    // Someone with projects knows the app: never shown to them.
    if (seen || useProjects.getState().list.length || useApp.getState().doc || useApp.getState().dialog) return;
    useApp.getState().openDialog('welcome');
  } catch {
    /* private mode: it would come back every time */
  }
}
