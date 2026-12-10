'use strict';

// Settings window: accounts and focus schedule. Talks to the app only through
// window.settingsApi (see settings-preload.js).

const $ = (id) => document.getElementById(id);
const api = window.settingsApi;
const DAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [0, 'Sun']];
let state = null;
let rules = [];
let dirty = false;

if (!/Mac/.test(navigator.platform)) $('switch-key').textContent = 'Ctrl+1';

// ---- accounts

// Stable colour per account id, so the same account keeps its avatar colour.
function hue(id) {
  let h = 0;
  for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

function renderAccounts() {
  const list = $('account-list');
  const editing = document.activeElement && document.activeElement.classList.contains('name') ? document.activeElement.dataset.id : null;
  list.replaceChildren();
  for (const acc of state.accounts) {
    const row = $('account-row').content.firstElementChild.cloneNode(true);
    row.classList.toggle('active', acc.active);
    const input = row.querySelector('.name');
    input.value = acc.name;
    const avatar = row.querySelector('.avatar');
    avatar.textContent = (acc.name.trim()[0] || '?').toUpperCase();
    avatar.style.setProperty('--hue', String(hue(acc.id)));
    input.addEventListener('input', () => { avatar.textContent = (input.value.trim()[0] || '?').toUpperCase(); });
    input.dataset.id = acc.id;
    const badge = row.querySelector('.badge');
    badge.hidden = !acc.unread;
    badge.textContent = acc.unread || '';
    const save = async () => {
      const result = await api.renameAccount(acc.id, input.value);
      $('accounts-error').textContent = result && !result.ok ? result.error : '';
    };
    row.querySelector('.rename').addEventListener('click', save);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(); });
    const remove = row.querySelector('.remove');
    remove.disabled = state.accounts.length === 1;
    remove.addEventListener('click', async () => {
      const result = await api.removeAccount(acc.id);
      $('accounts-error').textContent = result && !result.ok && result.error ? result.error : '';
    });
    list.appendChild(row);
    if (editing === acc.id) input.focus();
  }
  $('add-account').disabled = state.accounts.length >= state.maxAccounts;
}

$('add-account').addEventListener('click', async () => {
  const result = await api.addAccount();
  $('accounts-error').textContent = result && !result.ok ? result.error : '';
});

// ---- focus schedule

function renderRules() {
  const list = $('rule-list');
  list.replaceChildren();
  rules.forEach((rule, index) => {
    const row = $('rule-row').content.firstElementChild.cloneNode(true);
    const days = row.querySelector('.days');
    for (const [d, label] of DAYS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'day';
      b.textContent = label;
      b.setAttribute('aria-pressed', String(rule.days.includes(d)));
      b.addEventListener('click', () => {
        rule.days = rule.days.includes(d) ? rule.days.filter((x) => x !== d) : [...rule.days, d];
        markDirty();
        renderRules();
      });
      days.appendChild(b);
    }
    const start = row.querySelector('.start');
    const end = row.querySelector('.end');
    start.value = rule.start;
    end.value = rule.end;
    start.addEventListener('change', () => { rule.start = start.value; markDirty(); renderWeek(); });
    end.addEventListener('change', () => { rule.end = end.value; markDirty(); renderWeek(); });
    row.querySelector('.remove-rule').addEventListener('click', () => { rules.splice(index, 1); markDirty(); renderRules(); });
    list.appendChild(row);
  });
  $('add-rule').disabled = rules.length >= state.maxRules;
  for (const b of document.querySelectorAll('[data-preset]')) b.disabled = rules.length >= state.maxRules;
  renderWeek();
}

// Weekly timeline: one row per day, shaded where notifications pause.
function renderWeek() {
  const { weekBlocks, weeklyHours } = window.FocusPreview;
  const blocks = weekBlocks(rules);
  const grid = $('week-grid');
  grid.replaceChildren();
  for (const [d, label] of DAYS) {
    const name = document.createElement('span');
    name.className = 'week-day';
    name.textContent = label;
    const bar = document.createElement('div');
    bar.className = 'week-bar';
    for (const [a, b] of blocks[d]) {
      const span = document.createElement('i');
      span.style.left = `${(a / 1440) * 100}%`;
      span.style.width = `${((b - a) / 1440) * 100}%`;
      bar.appendChild(span);
    }
    grid.append(name, bar);
  }
  const on = $('focus-enabled').checked;
  const hours = weeklyHours(blocks);
  let next = '';
  if (on && rules.length) {
    const { quiet, inMinutes } = window.FocusPreview.nextChange(blocks, new Date());
    if (inMinutes !== null) {
      const at = new Date(Date.now() + inMinutes * 60000).toLocaleTimeString([], { weekday: inMinutes >= 1440 ? 'short' : undefined, hour: '2-digit', minute: '2-digit' });
      next = quiet ? ` Quiet now, until ${at}.` : ` Next quiet time starts ${at}.`;
    }
  }
  $('week-caption').textContent = rules.length
    ? `${hours} quiet hours a week${on ? '' : ' (schedule is off)'}.${next}`
    : 'Add a time range or a preset to see your quiet hours.';
  grid.classList.toggle('off', !on);
}

for (const b of document.querySelectorAll('[data-preset]')) {
  b.addEventListener('click', () => {
    const preset = window.FocusPreview.PRESETS[b.dataset.preset];
    for (const r of preset.rules) if (rules.length < state.maxRules) rules.push(JSON.parse(JSON.stringify(r)));
    if (!$('focus-enabled').checked) $('focus-enabled').checked = true;
    markDirty();
    renderRules();
  });
}

function markDirty() {
  dirty = true;
  $('focus-status').textContent = 'Unsaved changes';
}

$('add-rule').addEventListener('click', () => {
  rules.push({ days: [1, 2, 3, 4, 5], start: '09:00', end: '18:00' });
  markDirty();
  renderRules();
});
$('focus-enabled').addEventListener('change', () => { markDirty(); renderWeek(); });

$('save-focus').addEventListener('click', async () => {
  for (const r of rules) {
    if (r.days.length === 0) { $('focus-status').textContent = 'Pick at least one day for each time range.'; return; }
    if (!r.start || !r.end || r.start === r.end) { $('focus-status').textContent = 'Each time range needs a different start and end time.'; return; }
  }
  const result = await api.setFocus($('focus-enabled').checked, rules);
  if (result && result.ok) {
    dirty = false;
    $('focus-status').textContent = 'Saved ✓';
    const btn = $('save-focus');
    btn.classList.remove('saved'); void btn.offsetWidth; btn.classList.add('saved');
  } else {
    $('focus-status').textContent = (result && result.error) || 'Could not save the schedule.';
  }
});

// Ctrl+S / Cmd+S saves the schedule when there are unsaved changes.
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (dirty) $('save-focus').click();
  }
});

// ---- state

function render(next) {
  state = next;
  renderAccounts();
  if (!dirty) {
    rules = JSON.parse(JSON.stringify(state.focus.rules));
    $('focus-enabled').checked = state.focus.enabled;
    renderRules();
  }
  $('focus-status').textContent = dirty ? 'Unsaved changes' : (state.focus.status || '');
}

api.onState(render);
api.onSection((section) => {
  const el = section && document.getElementById(section);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
api.getState().then(render);
