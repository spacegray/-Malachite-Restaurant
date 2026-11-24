// Small client helpers shared by every page.
import { hours, formatTime } from '../data/site';
import { restaurantMinutes, restaurantToday } from './availability';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fade elements with .reveal in as they enter the viewport. */
export function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (!('IntersectionObserver' in window) || reducedMotion()) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}

/** Live "Open till 1 am / Opens 5 pm / Closed today" status, in the restaurant's time zone. */
export function liveStatus(now = new Date()): { state: 'open' | 'soon' | 'closed'; text: string } {
  const minutes = restaurantMinutes(now);
  const today = restaurantToday(now).getDay();
  const yesterday = (today + 6) % 7;
  const prev = hours[yesterday];
  // Still open from last night (bar past midnight)?
  if (prev && prev.bar > 1440 && minutes < prev.bar - 1440) {
    return { state: 'open', text: `Open till ${formatTime(prev.bar)}` };
  }
  const h = hours[today];
  if (h && minutes >= h.kitchen[0] && minutes < h.bar) {
    const left = h.bar - minutes;
    return { state: left <= 45 ? 'soon' : 'open', text: left <= 45 ? `Closing at ${formatTime(h.bar)}` : `Open till ${formatTime(h.bar)}` };
  }
  if (h && minutes < h.kitchen[0]) return { state: 'closed', text: `Opens ${formatTime(h.kitchen[0])} today` };
  for (let i = 1; i <= 7; i++) {
    const d = (today + i) % 7;
    const n = hours[d];
    if (n) {
      const day = i === 1 ? 'tomorrow' : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d];
      return { state: 'closed', text: `Opens ${day} ${formatTime(n.kitchen[0])}` };
    }
  }
  return { state: 'closed', text: 'Closed' };
}

export function initLive() {
  const update = () => {
    const s = liveStatus();
    document.querySelectorAll<HTMLElement>('[data-live]').forEach((el) => {
      el.textContent = s.text;
      el.dataset.state = s.state;
    });
  };
  update();
  setInterval(update, 60_000);
}
