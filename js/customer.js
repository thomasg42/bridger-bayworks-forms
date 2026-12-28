import { $, h } from './dom.js';
import { api } from './api.js';
import { FORM, formSnapshot } from './shared/form.js';
import { canonicalJson, sha256Hex } from './shared/canon.js';
import { STATES, cleanContact, dateTime } from './shared/rules.js';
import { SCRIPT_FONT, drawPad, typedPng } from './sigpad.js';
import { formNodes } from './formview.js';

// Everything lives in memory only: this may be a shared tablet, so nothing personal is left behind.
let session = null; // { id, token }
let signed = null;
let unlocked = false;
let mode = 'drawn';
let step = 'welcome';

const info = $('#info');
const sign = $('#sign');
const pad = drawPad();
$('#pad').append(pad.el);
$('#practice').hidden = FORM.approved;
$('#form-title').textContent = FORM.title;
$('#form-text').append(...formNodes(FORM));
$('#adult-text').textContent = FORM.adult;
$('#agree-text').textContent = FORM.consent;
info.state.append(...STATES.map((s) => h('option', { value: s, selected: s === 'MT' }, s)));

function show(name) {
  step = name;
  for (const el of document.querySelectorAll('[data-step]')) el.hidden = el.dataset.step !== name;
  window.scrollTo(0, 0);
  $(`[data-step="${name}"] h1`).focus({ preventScroll: true });
  if (name === 'form') {
    $('#who').textContent = `${info.first_name.value.trim()} ${info.last_name.value.trim()}`;
    $('#car').textContent = `${info.vehicle.value.trim()}, plate ${info.plate.value.trim().toUpperCase()}`;
    $('#today').textContent = dateTime(new Date().toISOString());
    pad.mount();
  }
  requestAnimationFrame(gate);
}
function go(name) { history.pushState({ step: name }, ''); show(name); }
history.replaceState({ step: 'welcome' }, '');
window.addEventListener('popstate', (e) => {
  const want = e.state?.step || 'welcome';
  // The phone's Back button moves between steps, but a signed form stays signed.
  if (signed) { history.pushState({ step: 'done' }, ''); show('done'); return; }
  show(want === 'form' && !session ? 'info' : want);
});

// ---------- the scroll gate: signing stays locked until the end of the form has been on screen ----------
function gate() {
  const box = $('#scrollbar');
  if (step !== 'form') { box.hidden = true; return; }
  const text = $('#form-text').getBoundingClientRect();
  const end = $('#form-end').getBoundingClientRect().top;
  if (!unlocked && end <= window.innerHeight) {
    unlocked = true;
    sign.inert = false;
    $('#locked').hidden = true;
  }
  $('#progress').style.width = `${Math.round(Math.min(1, Math.max(0.03, (window.innerHeight - text.top) / text.height)) * 100)}%`;
  box.hidden = unlocked;
}
window.addEventListener('scroll', gate, { passive: true });
window.addEventListener('resize', () => { if (step === 'form') pad.resize(); gate(); });
$('#more').addEventListener('click', () => window.scrollBy({ top: window.innerHeight * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

// ---------- step 1 ----------
$('#begin').addEventListener('click', () => go('info'));

function fieldErrors(errors) {
  for (const el of info.querySelectorAll('.bad')) { el.classList.remove('bad'); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
  for (const el of info.querySelectorAll('.hint')) el.remove();
  for (const [name, message] of Object.entries(errors)) {
    const input = info.elements[name];
    if (!input) continue;
    input.classList.add('bad');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', `hint-${name}`);
    input.after(h('span', { class: 'hint', id: `hint-${name}` }, message));
  }
  info.querySelector('.bad')?.focus();
}
function problem(sel, message) { const el = $(sel); el.textContent = message || ''; el.hidden = !message; }

async function busy(button, label, work) {
  const old = button.textContent;
  button.disabled = true;
  button.textContent = label;
  try { return await work(); } finally { button.disabled = false; button.textContent = old; }
}

info.addEventListener('submit', (e) => {
  e.preventDefault();
  if (info.querySelector('.btn').disabled) return;
  problem('#info-error');
  const raw = Object.fromEntries(new FormData(info));
  const { errors } = cleanContact(raw);
  fieldErrors(errors);
  if (Object.keys(errors).length) return;
  busy(info.querySelector('.btn'), 'Saving...', async () => {
    try {
      session = await api('POST', '/api/start', { ...raw, ...(session || {}) });
      go('form');
    } catch (err) {
      if (err.status === 404) session = null;
      fieldErrors(err.data?.fields || {});
      problem('#info-error', err.message);
    }
  });
});

// ---------- step 2 ----------
for (const b of sign.querySelectorAll('[data-mode]')) {
  b.addEventListener('click', () => {
    mode = b.dataset.mode;
    for (const x of sign.querySelectorAll('[data-mode]')) x.setAttribute('aria-pressed', String(x === b));
    $('#drawn').hidden = mode !== 'drawn';
    $('#typed').hidden = mode !== 'typed';
    if (mode === 'drawn') pad.mount();
  });
}
$('#clear').addEventListener('click', () => pad.clear());
$('#typed-name').addEventListener('input', (e) => { $('#typed-preview').textContent = e.target.value; });

sign.addEventListener('submit', (e) => {
  e.preventDefault();
  const button = sign.querySelector('.btn');
  if (button.disabled) return;
  problem('#sign-error');
  const typed = $('#typed-name').value.trim();
  if (!unlocked) return problem('#sign-error', 'Please scroll to the bottom of the form first.');
  if (mode === 'drawn' ? pad.isEmpty() : typed.length < 2) return problem('#sign-error', mode === 'drawn' ? 'Please sign in the box with your finger.' : 'Please type your full name.');
  if (!$('#adult').checked) return problem('#sign-error', 'Please check that you are 18 or older. If you are not, talk to Max.');
  if (!$('#agree').checked) return problem('#sign-error', 'Please check the box to agree.');
  busy(button, 'Submitting...', async () => {
    try {
      const out = await api('POST', '/api/sign', {
        ...session,
        form_sha256: await sha256Hex(canonicalJson(formSnapshot())),
        signature: mode === 'drawn' ? pad.toPng() : await typedPng(typed, SCRIPT_FONT),
        method: mode, read_to_end: unlocked, adult: true, agree: true,
      });
      signed = out.record;
      const c = signed.contact;
      $('#pass-name').textContent = `${c.first_name} ${c.last_name}`;
      $('#pass-car').textContent = `${c.vehicle}, plate ${c.plate}`;
      $('#pass-when').textContent = `Signed ${dateTime(signed.signed_at)}`;
      history.replaceState({ step: 'done' }, '');
      show('done');
    } catch (err) {
      problem('#sign-error', err.message);
    }
  });
});

// ---------- finished ----------
$('#copy').addEventListener('click', () => busy($('#copy'), 'Making your copy...', async () => {
  problem('#copy-error');
  try {
    const { buildPdf, pdfName, savePdf } = await import('./shared/pdf.js');
    savePdf(await buildPdf(signed), pdfName(signed));
  } catch {
    problem('#copy-error', 'Your form is signed and saved, but the copy did not download. Ask Max for one.');
  }
}));
$('#next').addEventListener('click', () => location.replace(location.pathname));
// Coming back to a remembered page must never show the last person's information.
window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
info.reset();
gate();
