'use strict';

// Focus schedule helpers for the settings page: preset ranges and the weekly
// timeline preview. Pure functions; loaded as a page script and by the tests.

(function (root) {
  const PRESETS = {
    workday: { label: 'Workdays 9–18', rules: [{ days: [1, 2, 3, 4, 5], start: '09:00', end: '18:00' }] },
    nights: { label: 'Every night 22–07', rules: [{ days: [0, 1, 2, 3, 4, 5, 6], start: '22:00', end: '07:00' }] },
    weekend: { label: 'Weekends all day', rules: [{ days: [6], start: '00:00', end: '23:59' }, { days: [0], start: '00:00', end: '23:59' }] },
  };

  const mins = (hhmm) => {
    const m = /^(\d{2}):(\d{2})$/.exec(hhmm || '');
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  };

  // Paused spans per weekday (0 = Sunday) as [startMin, endMin) pieces within that day.
  // Overnight ranges spill into the next day, as in src/focus.js.
  function weekBlocks(rules) {
    const out = [[], [], [], [], [], [], []];
    for (const r of rules || []) {
      const s = mins(r.start), e = mins(r.end);
      if (s === null || e === null || s === e || !Array.isArray(r.days)) continue;
      for (const d of r.days) {
        if (!Number.isInteger(d) || d < 0 || d > 6) continue;
        if (s < e) out[d].push([s, e]);
        else {
          out[d].push([s, 1440]);
          if (e > 0) out[(d + 1) % 7].push([0, e]);
        }
      }
    }
    return out.map(merge);
  }

  function merge(spans) {
    const sorted = spans.slice().sort((a, b) => a[0] - b[0]);
    const res = [];
    for (const [a, b] of sorted) {
      const last = res[res.length - 1];
      if (last && a <= last[1]) last[1] = Math.max(last[1], b);
      else res.push([a, b]);
    }
    return res;
  }

  // Total paused hours in a week, rounded to the nearest half hour.
  const weeklyHours = (blocks) => Math.round(blocks.flat().reduce((t, [a, b]) => t + b - a, 0) / 30) / 2;

  // Whether `now` is inside a quiet span, and when that next flips (minutes from now), scanning up to a week.
  function nextChange(blocks, now) {
    const quietAt = (day, m) => blocks[day].some(([a, b]) => m >= a && m < b);
    const d0 = now.getDay(), m0 = now.getHours() * 60 + now.getMinutes();
    const quiet = quietAt(d0, m0);
    for (let step = 1; step <= 7 * 1440; step++) {
      const t = m0 + step, day = (d0 + Math.floor(t / 1440)) % 7;
      if (quietAt(day, t % 1440) !== quiet) return { quiet, inMinutes: step };
    }
    return { quiet, inMinutes: null };
  }

  const api = { PRESETS, weekBlocks, weeklyHours, nextChange };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FocusPreview = api;
})(typeof window !== 'undefined' ? window : globalThis);
