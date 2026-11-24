// Client logic for <BookingWidget>. Each [data-booking] root gets its own controller.
import { formatTime, site } from '../data/site';
import {
  BOOKING_WINDOW_DAYS,
  areaLabels,
  dateKey,
  dayStatus,
  eventOn,
  parseKey,
  restaurantToday,
  slotsFor,
  type Area,
  type DayStatus,
  type Seating,
} from './availability';
import { addBooking, describe, icsFor, listBookings, setStatus, takenKeys, type Booking } from './bookings';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const statusText: Record<DayStatus, string> = {
  open: 'tables available',
  few: 'few tables left',
  full: 'fully booked',
  closed: 'closed',
  past: 'past date',
};
const bookable = (s: DayStatus) => s === 'open' || s === 'few';

export type BookingController = {
  open: (opts?: { date?: string; view?: 'book' | 'mine' }) => void;
  focusStart: () => void;
};

export function initBookingWidgets() {
  document.querySelectorAll<HTMLElement>('[data-booking]').forEach((root) => {
    if ((root as any)._booking) return;
    (root as any)._booking = createController(root);
  });
}

export function controllerFor(root: Element | null): BookingController | undefined {
  return root ? (root as any)._booking : undefined;
}

function createController(root: HTMLElement): BookingController {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const today = restaurantToday();
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + BOOKING_WINDOW_DAYS);

  const state = {
    party: 2,
    seating: 'any' as Seating,
    month: new Date(today.getFullYear(), today.getMonth(), 1),
    selected: '' as string,
    focus: '' as string,
    slot: '' as string, // "time|area"
    step: 1,
    last: null as Booking | null,
  };

  const partyEl = $<HTMLSelectElement>('[data-party]');
  const seatingEl = $<HTMLSelectElement>('[data-seating]');
  const calEl = $('[data-cal]');
  const monthEl = root.querySelector<HTMLElement>('.cal-title')!;
  const prevBtn = $<HTMLButtonElement>('[data-prev]');
  const nextBtn = $<HTMLButtonElement>('[data-next]');
  const dateCta = $<HTMLButtonElement>('[data-date-cta]');
  const slotsEl = $('[data-slots]');
  const slotErr = $('[data-slot-err]');
  const dateLabel = $('[data-date-label]');
  const summary = $('[data-summary]');
  const form = $<HTMLFormElement>('[data-form]');
  const ticket = $('[data-ticket]');
  const mineEl = $('[data-mine]');
  const announce = $('[data-announce]');
  const privateNote = $('[data-private-note]');

  const isWide = () => root.getBoundingClientRect().width >= 900;
  const say = (msg: string) => {
    announce.textContent = '';
    setTimeout(() => (announce.textContent = msg), 60);
  };

  // ---------- calendar ----------
  function firstBookable(from: Date): string {
    const taken = takenKeys();
    const d = new Date(from);
    for (let i = 0; i <= BOOKING_WINDOW_DAYS; i++) {
      const k = dateKey(d);
      if (bookable(dayStatus(k, today, state.party, taken))) return k;
      d.setDate(d.getDate() + 1);
    }
    return dateKey(from);
  }

  function renderCalendar() {
    const taken = takenKeys();
    const y = state.month.getFullYear();
    const m = state.month.getMonth();
    monthEl.textContent = `${MONTHS[m]} ${y}`;
    prevBtn.disabled = y === today.getFullYear() && m === today.getMonth();
    nextBtn.disabled = new Date(y, m + 1, 1) > maxDate;

    const first = new Date(y, m, 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const days = new Date(y, m + 1, 0).getDate();
    if (!state.focus || parseKey(state.focus).getMonth() !== m || parseKey(state.focus).getFullYear() !== y) {
      state.focus = state.selected && parseKey(state.selected).getMonth() === m && parseKey(state.selected).getFullYear() === y ? state.selected : dateKey(first < today ? today : first);
    }

    let html = `<table class="cal" role="grid" aria-labelledby="${monthEl.id}"><thead><tr>${DOW.map((d) => `<th scope="col" abbr="${d}">${d.slice(0, 2).toUpperCase()}</th>`).join('')}</tr></thead><tbody><tr>`;
    for (let i = 0; i < offset; i++) html += '<td role="gridcell"></td>';
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d);
      const key = dateKey(date);
      const st = dayStatus(key, today, state.party, taken);
      const ev = eventOn(key);
      const sel = key === state.selected;
      const label = `${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}, ${statusText[st]}${ev ? `, event: ${ev.title}` : ''}`;
      const cls = ['day', st, ev ? 'ev' : '', key === dateKey(today) ? 'today' : ''].join(' ');
      html += `<td role="gridcell" aria-selected="${sel}"><button type="button" class="${cls}" data-key="${key}" tabindex="${key === state.focus ? 0 : -1}" aria-label="${label}"${bookable(st) ? '' : ' aria-disabled="true"'}>${d}</button></td>`;
      if ((offset + d) % 7 === 0 && d !== days) html += '</tr><tr>';
    }
    const tail = (7 - ((offset + days) % 7)) % 7;
    for (let i = 0; i < tail; i++) html += '<td role="gridcell"></td>';
    html += '</tr></tbody></table>';
    calEl.innerHTML = html;
  }

  function focusDay(key: string) {
    const d = parseKey(key);
    if (d < today) key = dateKey(today);
    if (parseKey(key) > maxDate) key = dateKey(maxDate);
    state.focus = key;
    const kd = parseKey(key);
    if (kd.getMonth() !== state.month.getMonth() || kd.getFullYear() !== state.month.getFullYear()) {
      state.month = new Date(kd.getFullYear(), kd.getMonth(), 1);
      renderCalendar();
    } else {
      calEl.querySelectorAll<HTMLButtonElement>('.day').forEach((b) => (b.tabIndex = b.dataset.key === key ? 0 : -1));
    }
    calEl.querySelector<HTMLButtonElement>(`[data-key="${key}"]`)?.focus();
  }

  calEl.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.day');
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') {
      say(`${b.getAttribute('aria-label')}. Choose another date.`);
      return;
    }
    selectDate(b.dataset.key!);
    calEl.querySelector<HTMLButtonElement>(`[data-key="${state.selected}"]`)?.focus();
  });

  calEl.addEventListener('keydown', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.day');
    if (!b) return;
    const d = parseKey(b.dataset.key!);
    const move = (days: number) => {
      d.setDate(d.getDate() + days);
      return true;
    };
    let handled = false;
    switch (e.key) {
      case 'ArrowRight': handled = move(1); break;
      case 'ArrowLeft': handled = move(-1); break;
      case 'ArrowDown': handled = move(7); break;
      case 'ArrowUp': handled = move(-7); break;
      case 'Home': handled = move(-((d.getDay() + 6) % 7)); break;
      case 'End': handled = move(6 - ((d.getDay() + 6) % 7)); break;
      case 'PageDown': d.setMonth(d.getMonth() + 1); handled = true; break;
      case 'PageUp': d.setMonth(d.getMonth() - 1); handled = true; break;
    }
    if (handled) {
      e.preventDefault();
      focusDay(dateKey(d));
    }
  });

  prevBtn.addEventListener('click', () => {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1);
    renderCalendar();
  });
  nextBtn.addEventListener('click', () => {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1);
    renderCalendar();
  });

  function selectDate(key: string) {
    state.selected = key;
    state.focus = key;
    state.slot = '';
    renderCalendar();
    renderTimes();
    renderSummary();
    updateCta();
    say(`${parseKey(key).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} selected.`);
  }

  function updateCta() {
    const ok = !!state.selected && state.party <= site.maxOnlineParty;
    dateCta.disabled = !ok;
    dateCta.textContent = ok ? `${parseKey(state.selected).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · see times →` : 'Choose a date';
  }

  // ---------- times ----------
  function visibleSlots() {
    if (!state.selected) return [];
    const all = slotsFor(state.selected, state.party, takenKeys());
    if (state.seating !== 'any') return all.filter((s) => s.area === state.seating);
    // "Any": one dining-time slot per time (dining first, then counter), plus late bar slots.
    const out: typeof all = [];
    const times = [...new Set(all.filter((s) => s.area !== 'bar').map((s) => s.time))];
    times.forEach((t) => {
      const dining = all.find((s) => s.time === t && s.area === 'dining')!;
      const counter = all.find((s) => s.time === t && s.area === 'counter')!;
      out.push(dining.available ? dining : counter.available ? counter : dining);
    });
    return [...out, ...all.filter((s) => s.area === 'bar')];
  }

  function renderTimes() {
    slotErr.textContent = '';
    if (!state.selected) {
      dateLabel.textContent = '—';
      slotsEl.innerHTML = '<p class="note" style="grid-column:1/-1">Choose a date first.</p>';
      return;
    }
    const d = parseKey(state.selected);
    dateLabel.textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const slots = visibleSlots();
    const name = `${root.id}-slot`;
    if (!slots.length) {
      slotsEl.innerHTML = `<p class="note" style="grid-column:1/-1">${
        state.seating === 'bar'
          ? 'Bar seats are walk-in only on this night. Late bar booking opens Friday and Saturday from 10:30 pm.'
          : 'No online times on this date.'
      }</p>`;
      return;
    }
    slotsEl.innerHTML = slots
      .map((s) => {
        const v = `${s.time}|${s.area}`;
        const label = s.available ? (s.area === 'bar' ? 'Bar' : s.area === 'counter' ? 'Counter' : 'Dining') : 'Full';
        return `<label class="slot ${s.area}"><input type="radio" name="${name}" value="${v}" ${s.available ? '' : 'disabled'} ${v === state.slot ? 'checked' : ''} aria-label="${formatTime(s.time)}, ${s.available ? areaLabels[s.area] : 'fully booked'}"><span>${clock(s.time)}<small>${label}</small></span></label>`;
      })
      .join('');
    if (!slots.some((s) => s.available)) slotErr.textContent = 'Fully booked for this seating. Try another date or seating.';
  }

  slotsEl.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    state.slot = input.value;
    slotErr.textContent = '';
    renderSummary();
    updateSteps();
  });

  function renderSummary() {
    if (!state.selected || !state.slot) {
      summary.textContent = state.selected ? 'Now pick a time.' : 'Choose a date and time.';
      return;
    }
    const [t, area] = state.slot.split('|');
    const info = describe({ date: state.selected, time: Number(t), party: state.party, area: area as Area });
    summary.textContent = `${info.when} · ${info.guests}`;
  }

  // ---------- details ----------
  const fieldErr = (input: HTMLInputElement, msg: string) => {
    const err = root.querySelector(`#${input.id}-err`)!;
    err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.selected) {
      goTo(1);
      say('Choose a date first.');
      return;
    }
    if (!state.slot) {
      slotErr.textContent = 'Pick a time to continue.';
      goTo(2);
      return;
    }
    const name = form.elements.namedItem('name') as HTMLInputElement;
    const email = form.elements.namedItem('email') as HTMLInputElement;
    const okName = fieldErr(name, name.value.trim().length < 2 ? 'Please enter your name.' : '');
    const okEmail = fieldErr(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email, like name@example.com.');
    if (!okName || !okEmail) {
      (okName ? email : name).focus();
      return;
    }
    const [t, area] = state.slot.split('|');
    const occasion = (form.elements.namedItem('occasion') as HTMLSelectElement).value || undefined;
    state.last = addBooking({ date: state.selected, time: Number(t), area: area as Area, party: state.party, name: name.value.trim(), occasion });
    form.reset();
    renderTicket();
    renderCalendar();
    renderTimes();
    goTo(4);
    say(`Demo booking confirmed. Reference ${state.last.ref}.`);
    document.dispatchEvent(new CustomEvent('malachite:bookings-changed'));
  });

  function renderTicket() {
    const b = state.last;
    if (!b) return;
    const info = describe(b);
    ticket.innerHTML = `<dt>Name</dt><dd>${escapeHtml(b.name)}</dd><dt>Guests</dt><dd>${info.guests}</dd><dt>When</dt><dd>${info.when}</dd>${
      b.occasion ? `<dt>Occasion</dt><dd>${escapeHtml(b.occasion)}</dd>` : ''
    }<dt>Ref</dt><dd class="ref">${b.ref}</dd>`;
  }

  $('[data-ics]').addEventListener('click', () => {
    if (!state.last) return;
    const blob = new Blob([icsFor(state.last)], { type: 'text/calendar' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `malachite-${state.last.ref}.ics`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // ---------- my bookings ----------
  function renderMine() {
    const list = listBookings();
    mineEl.innerHTML = list.length
      ? list
          .map((b) => {
            const info = describe(b);
            return `<li><div><b>${info.when}</b><br><span class="note">${info.guests} · ${b.ref}</span></div><div class="text-right"><span class="st ${b.status}">${b.status}</span>${
              b.status === 'booked' ? `<br><button type="button" class="btn btn-line btn-sm mt-2" data-cancel="${b.ref}">Cancel</button>` : ''
            }</div></li>`;
          })
          .join('')
      : '<li><span class="note">No bookings yet in this browser.</span></li>';
  }
  mineEl.addEventListener('click', (e) => {
    const ref = (e.target as HTMLElement).closest<HTMLElement>('[data-cancel]')?.dataset.cancel;
    if (!ref) return;
    setStatus(ref, 'cancelled');
    renderMine();
    renderCalendar();
    renderTimes();
    say(`Booking ${ref} cancelled.`);
    mineEl.querySelector<HTMLElement>('button')?.focus() ?? root.querySelector<HTMLElement>('[data-back-book]')?.focus();
    document.dispatchEvent(new CustomEvent('malachite:bookings-changed'));
  });
  $('[data-show-mine]').addEventListener('click', () => setView('mine'));
  $('[data-back-book]').addEventListener('click', () => {
    setView('book');
    goTo(state.step === 4 ? 1 : state.step);
  });
  $('[data-again]').addEventListener('click', () => {
    state.slot = '';
    state.last = null;
    renderTimes();
    renderSummary();
    goTo(1);
  });

  function setView(view: 'book' | 'mine') {
    root.dataset.view = view;
    if (view === 'mine') {
      renderMine();
      root.querySelector<HTMLElement>('.p-mine .bw-h')?.focus();
    }
  }

  // ---------- steps ----------
  function updateSteps() {
    const effective = isWide() && state.step < 4 ? (state.slot ? 3 : state.selected ? 2 : 1) : state.step;
    root.querySelectorAll<HTMLElement>('.bw-steps li').forEach((li) => {
      const s = Number(li.dataset.s);
      li.classList.toggle('done', s < effective || (state.step === 4 && s === 4));
      if (s === effective) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
  }

  function goTo(step: number, focus = true) {
    if (step === 2 && !state.selected) step = 1;
    if (step === 3 && !state.slot) {
      if (state.selected) slotErr.textContent = 'Pick a time to continue.';
      step = state.selected ? 2 : 1;
    }
    state.step = step;
    root.dataset.step = String(step);
    root.dataset.view = 'book';
    updateSteps();
    if (!focus) return;
    if (step === 4) root.querySelector<HTMLElement>('.ticket-h')?.focus();
    else if (!isWide()) root.querySelector<HTMLElement>(`.bw-panel:nth-child(${step}) .bw-h`)?.focus();
  }

  root.addEventListener('click', (e) => {
    const to = (e.target as HTMLElement).closest<HTMLElement>('[data-to]')?.dataset.to;
    if (to) goTo(Number(to));
  });

  partyEl.addEventListener('change', () => {
    state.party = Number(partyEl.value);
    const big = state.party > site.maxOnlineParty;
    privateNote.hidden = !big;
    if (!big) {
      if (state.selected && !bookable(dayStatus(state.selected, today, state.party, takenKeys()))) state.selected = '';
      state.slot = '';
      renderCalendar();
      renderTimes();
      renderSummary();
    }
    calEl.toggleAttribute('inert', big);
    calEl.style.opacity = big ? '.35' : '';
    updateCta();
  });
  seatingEl.addEventListener('change', () => {
    state.seating = seatingEl.value as Seating;
    state.slot = '';
    renderTimes();
    renderSummary();
  });

  new ResizeObserver(() => updateSteps()).observe(root);
  // Keep both widgets (inline + dialog) in sync when either one changes a booking.
  document.addEventListener('malachite:bookings-changed', () => {
    renderCalendar();
    renderTimes();
    if (root.dataset.view === 'mine') renderMine();
  });

  // init
  function reset(date?: string) {
    const key = date && bookable(dayStatus(date, today, state.party, takenKeys())) ? date : '';
    if (date) {
      const d = parseKey(date);
      state.month = new Date(d.getFullYear(), d.getMonth(), 1);
      state.focus = date;
    }
    state.selected = key || (date ? '' : firstBookable(today));
    if (!date) state.month = new Date(parseKey(state.selected).getFullYear(), parseKey(state.selected).getMonth(), 1);
    state.slot = '';
    renderCalendar();
    renderTimes();
    renderSummary();
    updateCta();
    goTo(1, false);
    if (date && !key) say('That night is fully booked in this demo. Choose another date.');
  }
  reset();

  return {
    open(opts = {}) {
      if (opts.view === 'mine') {
        setView('mine');
        return;
      }
      setView('book');
      reset(opts.date);
    },
    focusStart() {
      root.querySelector<HTMLElement>('.p-date .bw-h')?.focus();
    },
  };
}

/** 7:30 / 6:00 / 12:00 style label for slot buttons. */
function clock(min: number) {
  const m = min % 1440;
  const h = Math.floor(m / 60) % 12 || 12;
  return `${h}:${String(m % 60).padStart(2, '0')}`;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
