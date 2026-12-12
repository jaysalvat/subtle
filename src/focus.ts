/**
 * Keyboard focus. The app's keys work wherever you click (Space plays right after a click on a
 * button), so a focused button only gets Space and Enter when it was reached with Tab.
 * Also here: Tab stays inside an open window, and a focused row or block follows the selection.
 */
import { useEffect, type RefObject } from 'react';
import { usePlayback } from './store/playback';

let byTab = false;
/** The focus is being moved with Tab (until the next click). */
export const focusByTab = () => byTab;
function setByTab(on: boolean) {
  byTab = on;
  // For the styles: a row or block that was clicked shows no outline once a key is pressed.
  document.documentElement.toggleAttribute('data-by-tab', on);
}

/** This key press belongs to the button that has the focus, not to the app's shortcuts. */
export function pressesButton(e: KeyboardEvent): boolean {
  if ((e.key !== 'Enter' && e.key !== ' ') || e.altKey || e.metaKey || e.ctrlKey) return false;
  const el = (e.target as Element | null)?.closest?.('button, a[href], summary');
  return !!el && (byTab || el.getAttribute('role') === 'menuitem');
}

const FOCUSABLE = 'a[href], button, input, select, textarea, summary, video[controls], [tabindex]';

function tabStops(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
    if (el.tabIndex < 0 || el.matches(':disabled') || !el.getClientRects().length) return false;
    // Tab only stops on the chosen radio of a group.
    if (el instanceof HTMLInputElement && el.type === 'radio' && el.name && !el.checked)
      return !root.querySelector(`input[type=radio][name="${CSS.escape(el.name)}"]:checked`);
    return true;
  });
}

/** Tab goes round inside the window on top (Dialog, Confirm), never to the app behind it. */
function keepInWindow(e: KeyboardEvent) {
  const root = Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"]')).pop();
  if (!root) return;
  const stops = tabStops(root);
  const at = document.activeElement;
  const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
  if (stops.length && root.contains(at) && at !== edge && !(e.shiftKey && at === root)) return;
  e.preventDefault();
  (e.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Tab') return;
      setByTab(true);
      keepInWindow(e);
    },
    true,
  );
  window.addEventListener('pointerdown', () => setByTab(false), true);
}

/** In a list reached with Tab, the focus goes with the selected item (↑ ↓), not while playing. */
export function useFocusFollows(ref: RefObject<HTMLElement | null>, on: boolean, item: string) {
  useEffect(() => {
    const at = document.activeElement;
    if (on && byTab && !usePlayback.getState().playing && at !== ref.current && at?.matches(item)) ref.current?.focus({ preventScroll: true });
  }, [ref, on, item]);
}
