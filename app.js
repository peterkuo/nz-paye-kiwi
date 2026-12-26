'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nz-paye-kiwi.language';
const stateKey = 'nz-paye-kiwi.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  inputMode: 'salary',
  payPeriod: 'fortnightly',
  annualSalary: 85000,
  hourlyRate: 35,
  hoursPerWeek: 40,
  kiwiSaverRate: 3,
  studentLoan: false
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeState(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeState(DEFAULT_STATE);
    return normalizeState(parsed);
  } catch {
    return normalizeState(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNzd(amount, decimals = 2) {
  return '$' + Number(amount).toLocaleString('en-NZ', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-paye-kiwi', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderSplitBar(res) {
  const svg = el('splitSvg');
  if (!svg) return;
  const W = 640;
  const H = 24;
  const total = res.annual.gross;
  if (total <= 0) {
    svg.replaceChildren(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#ebe8dd' }));
    return;
  }
  const segments = [
    { val: res.annual.net, fill: '#1f5c4b' },
    { val: res.annual.tax, fill: '#c78b36' },
    { val: res.annual.acc, fill: '#6c7c89' },
    { val: res.annual.kiwiSaver, fill: '#2c6f8a' },
    { val: res.annual.studentLoan, fill: '#b85340' }
  ];
  let cursor = 0;
  const nodes = [];
  for (const seg of segments) {
    if (seg.val <= 0) continue;
    const width = (seg.val / total) * W;
    nodes.push(svgEl('rect', {
      x: cursor.toFixed(2),
      y: 0,
      width: Math.max(1, width).toFixed(2),
      height: H,
      fill: seg.fill
    }));
    cursor += width;
  }
  svg.replaceChildren(...nodes);
}

function render() {
  const t = messages[currentLang()];
  const res = calculatePay(state);
  state = res.config;
  const p = res.period;

  const suffixMap = {
    weekly: t.suffixWeekly,
    fortnightly: t.suffixFortnightly,
    monthly: t.suffixMonthly,
    annual: t.suffixAnnual
  };

  el('taxCodePill').textContent = t.taxCodeLabel.replace('{code}', res.taxCode);
  el('netPayValue').textContent = formatNzd(p.net);
  el('periodSuffix').textContent = suffixMap[p.key];
  el('heroGross').textContent = formatNzd(p.gross);
  el('keepPct').textContent = t.keepLabel.replace('{pct}', res.keepPct.toFixed(1));

  for (const btn of document.querySelectorAll('[data-period]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.period === state.payPeriod));
  }
  for (const btn of document.querySelectorAll('[data-mode]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.inputMode));
  }
  for (const btn of document.querySelectorAll('[data-ks]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.ks) === state.kiwiSaverRate));
  }
  for (const btn of document.querySelectorAll('[data-sl]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.sl === '1') === state.studentLoan));
  }
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(state.inputMode === 'salary' && Number(btn.dataset.preset) === state.annualSalary));
  }

  el('salaryGroup').hidden = state.inputMode !== 'salary';
  el('hourlyGroup').hidden = state.inputMode !== 'hourly';

  const salaryInput = el('salary');
  if (document.activeElement !== salaryInput) salaryInput.value = String(state.annualSalary);
  el('salaryRange').value = String(Math.min(250000, Math.max(20000, state.annualSalary)));

  const hourlyInput = el('hourlyRate');
  if (document.activeElement !== hourlyInput) hourlyInput.value = String(state.hourlyRate);
  const hoursInput = el('hoursPerWeek');
  if (document.activeElement !== hoursInput) hoursInput.value = String(state.hoursPerWeek);
  el('hourlyEquiv').textContent = t.hourlyEquiv.replace('{annual}', formatNzd(res.annual.gross, 0));

  el('bdGross').textContent = formatNzd(p.gross);
  el('bdAnnualGross').textContent = formatNzd(res.annual.gross, 0) + ' / yr';
  el('bdTax').textContent = '−' + formatNzd(p.tax);
  el('bdTopBracket').textContent = t.topBracket.replace('{rate}', String(+(res.topMarginalRate * 100).toFixed(1)));
  el('bdAcc').textContent = '−' + formatNzd(p.acc);
  el('bdAccNote').textContent = res.accCapped ? t.accCappedNote : t.accRateNote;
  el('bdKs').textContent = p.kiwiSaver > 0 ? '−' + formatNzd(p.kiwiSaver) : formatNzd(0);
  el('bdKsNote').textContent = state.kiwiSaverRate > 0
    ? t.ksEmployerNote.replace('{amt}', formatNzd(p.employerKiwiSaver))
    : t.ksZeroNote;
  el('bdSl').textContent = p.studentLoan > 0 ? '−' + formatNzd(p.studentLoan) : formatNzd(0);
  el('bdSlNote').textContent = state.studentLoan ? t.slActiveNote : t.slOffNote;
  el('bdNet').textContent = formatNzd(p.net);
  el('bdAnnualNet').textContent = formatNzd(res.annual.net, 0) + ' / yr';

  renderSplitBar(res);
}

for (const btn of document.querySelectorAll('[data-period]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, payPeriod: btn.dataset.period });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-mode]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, inputMode: btn.dataset.mode });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-ks]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, kiwiSaverRate: Number(btn.dataset.ks) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-sl]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, studentLoan: btn.dataset.sl === '1' });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, inputMode: 'salary', annualSalary: Number(btn.dataset.preset) });
    saveState();
    render();
  };
}

el('salaryDown').onclick = () => {
  state = normalizeState({ ...state, annualSalary: state.annualSalary - 2000 });
  saveState();
  render();
};
el('salaryUp').onclick = () => {
  state = normalizeState({ ...state, annualSalary: state.annualSalary + 2000 });
  saveState();
  render();
};
el('salary').oninput = e => {
  state = normalizeState({ ...state, annualSalary: Number(e.target.value) });
  saveState();
  render();
};
el('salaryRange').oninput = e => {
  state = normalizeState({ ...state, annualSalary: Number(e.target.value) });
  saveState();
  render();
};

el('hourlyDown').onclick = () => {
  state = normalizeState({ ...state, hourlyRate: state.hourlyRate - 1 });
  saveState();
  render();
};
el('hourlyUp').onclick = () => {
  state = normalizeState({ ...state, hourlyRate: state.hourlyRate + 1 });
  saveState();
  render();
};
el('hourlyRate').oninput = e => {
  state = normalizeState({ ...state, hourlyRate: Number(e.target.value) });
  saveState();
  render();
};

el('hoursDown').onclick = () => {
  state = normalizeState({ ...state, hoursPerWeek: state.hoursPerWeek - 2 });
  saveState();
  render();
};
el('hoursUp').onclick = () => {
  state = normalizeState({ ...state, hoursPerWeek: state.hoursPerWeek + 2 });
  saveState();
  render();
};
el('hoursPerWeek').oninput = e => {
  state = normalizeState({ ...state, hoursPerWeek: Number(e.target.value) });
  saveState();
  render();
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = calculatePay(state);
  const p = res.period;
  const periodLabelMap = {
    weekly: t.periodWeekly,
    fortnightly: t.periodFortnightly,
    monthly: t.periodMonthly,
    annual: t.periodAnnual
  };
  const text = t.summaryTemplate
    .replace('{period}', periodLabelMap[p.key])
    .replace('{code}', res.taxCode)
    .replace('{gross}', formatNzd(p.gross))
    .replace('{net}', formatNzd(p.net))
    .replace('{keep}', res.keepPct.toFixed(1))
    .replace('{tax}', formatNzd(p.tax))
    .replace('{acc}', formatNzd(p.acc))
    .replace('{ks}', String(state.kiwiSaverRate))
    .replace('{ksAmt}', formatNzd(p.kiwiSaver))
    .replace('{slAmt}', formatNzd(p.studentLoan));

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  lastUndoSnapshot = { ...state };
  state = normalizeState(DEFAULT_STATE);
  saveState();
  render();
  showToast(t.resetDone, { canUndo: true, durationMs: 4200 });
};

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!lastUndoSnapshot) return;
    state = normalizeState(lastUndoSnapshot);
    lastUndoSnapshot = null;
    saveState();
    render();
    toast.classList.remove('show', 'has-action');
    undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  };
}

translate();
