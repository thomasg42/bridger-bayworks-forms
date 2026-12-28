import { $, h } from './dom.js';
import { api } from './api.js';
import { FORM } from './shared/form.js';
import { dateTime, prettyPhone } from './shared/rules.js';
import { formNodes } from './formview.js';

// Max's private link ends in #k=<key>. The part after # never leaves the phone in a web address, and this
// device remembers it, so the plain address works here too after the first time.
const KEY = 'bb-forms-key';
const fromLink = /^#k=([\w-]{32,})$/.exec(location.hash)?.[1];
if (fromLink) localStorage.setItem(KEY, fromLink);
let token = fromLink || localStorage.getItem(KEY);
let filter = '';
let next = null;
let turn = 0;

function lockedOut() {
  token = null;
  localStorage.removeItem(KEY);
  $('#app').hidden = true;
  $('#login').hidden = false;
  $('#list').replaceChildren(); // no customer details left on screen
  $('#person').replaceChildren();
}
async function call(method, path) {
  try { return await api(method, path, null, token); } catch (e) { if (e.status === 401) lockedOut(); throw e; }
}
const fail = (message) => { $('#app-error').textContent = message || ''; $('#app-error').hidden = !message; };
const guard = (work) => async (...a) => { fail(); try { await work(...a); } catch (e) { if (token) fail(e.message); } };

function view(name) {
  for (const id of ['people', 'person', 'form', 'backup']) $(`#${id}`).hidden = id !== name;
  for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', String(b.dataset.view === name || (name === 'person' && b.dataset.view === 'people')));
  window.scrollTo(0, 0);
}
const tag = (text, kind) => h('span', { class: `tag ${kind}` }, text);
const mark = (signed) => h('span', { class: `mark ${signed ? 'ok' : 'wait'}` }, h('b', { 'aria-hidden': 'true' }, signed ? '✓' : '!'), signed ? 'Completed' : 'Incomplete');
const tags = (r, saved) => [r.practice ? tag('Practice', 'wait') : null, tag(saved ? 'Backed up' : 'Backup waiting', saved ? 'ok' : 'wait')];

async function load(append = false) {
  const mine = ++turn;
  const q = new URLSearchParams({ q: $('#q').value, status: filter, offset: append ? next : 0 });
  const out = await call('GET', `/api/records?${q}`);
  if (mine !== turn) return; // a newer search already started
  const items = out.records.map((r) => h('li', {}, h('button', { onclick: guard(() => open(r.id)) },
    h('span', { class: 'info' }, h('strong', {}, `${r.first_name} ${r.last_name}`),
      h('span', {}, prettyPhone(r.phone)), h('span', {}, `${r.vehicle}, ${r.plate}`), h('span', {}, dateTime(r.signed_at || r.created_at)),
      h('span', { class: 'tags' }, ...tags(r, r.backed_up))),
    mark(r.status === 'signed'))));
  if (append) $('#list').append(...items); else $('#list').replaceChildren(...items);
  next = out.next;
  $('#older').hidden = next === null;
  const n = $('#list').children.length;
  $('#count').textContent = n ? `Showing ${n}${next !== null ? ', newest first' : ''}` : 'Nobody here yet.';
}

async function open(id) {
  const { status, record: r, seal_ok, backed_up, backed_up_at, backup_error } = await call('GET', `/api/records/${id}`);
  const c = r.contact;
  const row = (k, v) => h('div', {}, h('dt', {}, k), h('dd', {}, v));
  const signed = status === 'signed';
  $('#person').replaceChildren(
    h('button', { class: 'link', onclick: () => view('people') }, '← Back to everyone'),
    h('div', { class: 'headline' }, h('h1', {}, `${c.first_name} ${c.last_name}`), mark(signed)),
    h('p', { class: 'tags' }, ...tags(r, backed_up)),
    h('p', { class: 'actions' }, h('a', { class: 'btn yellow', href: `tel:+1${c.phone}` }, 'Call'), h('a', { class: 'btn outline', href: `sms:+1${c.phone}` }, 'Text'), h('a', { class: 'btn outline', href: `mailto:${encodeURIComponent(c.email)}` }, 'Email')),
    h('dl', { class: 'who' }, row('Phone', prettyPhone(c.phone)), row('Email', c.email), row('Address', `${c.street}, ${c.city}, ${c.state} ${c.zip}`), row('Vehicle', c.vehicle), row('License plate', c.plate), row('Came in', dateTime(r.started_at)),
      signed ? row('Signed', dateTime(r.signed_at)) : null, signed ? row('Signed on', `${r.device}, ${r.ip || 'no address'}`) : null, row('Backup', backed_up ? `Saved ${dateTime(backed_up_at)}` : backup_error || 'Waiting to be sent')),
    ...(signed ? [
      seal_ok ? null : h('p', { class: 'error' }, 'Warning: this record does not match its fingerprint. Check the backup copy.'),
      h('img', { class: 'signature', src: r.signature, alt: `Signature of ${c.first_name} ${c.last_name}` }),
      h('button', { class: 'btn yellow', onclick: guard(async () => { const p = await import('./shared/pdf.js'); p.savePdf(await p.buildPdf(r), p.pdfName(r)); }) }, 'Open signed form (PDF)'),
      h('details', {}, h('summary', {}, 'Read what they signed'), ...formNodes(r.form)),
    ] : [h('p', {}, 'They gave their information but never signed the form.')]).filter(Boolean),
  );
  view('person');
}

async function backup() {
  const s = await call('GET', '/api/status');
  const b = s.backup;
  $('#practice').hidden = s.approved;
  const warn = !b.connected ? 'The Google Drive backup is not connected yet. Forms are saved here only.' : b.error ? `${b.waiting} waiting to be backed up. It keeps trying every 10 minutes. Last problem: ${b.error}` : '';
  $('#backup-warn').textContent = warn;
  $('#backup-warn').hidden = !warn;
  $('#backup').replaceChildren(
    h('h1', {}, 'Backup'),
    h('p', { class: 'lead' }, 'Every person and every signed form is saved here, and again in Google Drive.'),
    h('dl', { class: 'who' }, h('div', {}, h('dt', {}, 'People'), h('dd', {}, String(s.total))), h('div', {}, h('dt', {}, 'Signed forms'), h('dd', {}, String(s.signed))), h('div', {}, h('dt', {}, 'Backed up'), h('dd', {}, `${s.total - b.waiting} of ${s.total}`)), h('div', {}, h('dt', {}, 'Last backup'), h('dd', {}, b.last ? dateTime(b.last) : 'None yet'))),
    ...[b.folder_url ? h('a', { class: 'btn yellow', href: b.folder_url, target: '_blank', rel: 'noopener' }, 'Open the backup folder') : null,
      b.connected && b.waiting ? h('button', { class: 'btn outline', onclick: guard(async (e) => { e.target.disabled = true; e.target.textContent = 'Backing up...'; await call('POST', '/api/backup'); await backup(); }) }, 'Back up now') : null].filter(Boolean),
  );
}

function formTab() {
  const link = new URL('../', location.href).href.replace(/index\.html$/, '');
  $('#form').replaceChildren(
    h('h1', {}, 'Liability form'),
    h('p', { class: 'lead' }, 'This is the link customers use. Put the code on the counter or text them the link.'),
    h('img', { class: 'qr', src: '../img/form-qr.svg', alt: 'QR code that opens the form' }),
    h('p', { class: 'fine' }, link),
    h('p', { class: 'actions' }, h('button', { class: 'btn yellow', onclick: async (e) => { try { await navigator.clipboard.writeText(link); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Copy it from above'; } } }, 'Copy link'), h('a', { class: 'btn outline', href: '../' }, 'Open the form'), h('a', { class: 'btn outline', href: '../sign/' }, 'Print sign')),
    h('h1', {}, FORM.title), h('p', { class: 'fine' }, `Version ${FORM.version}`), ...formNodes(FORM), h('ul', {}, h('li', {}, FORM.adult), h('li', {}, FORM.consent)),
  );
}

// A cell starting with = + - @ would run as a formula in a spreadsheet, so it gets a quote in front.
const cell = (v) => `"${String(v ?? '').replace(/^([=+\-@\t\r])/, "'$1").replace(/"/g, '""')}"`;
async function csv() {
  const rows = [['First name', 'Last name', 'Phone', 'Email', 'Street', 'City', 'State', 'ZIP', 'Vehicle', 'Plate', 'Came in', 'Signed', 'Practice', 'Record']];
  for (let offset = 0; offset !== null;) {
    const out = await call('GET', `/api/records?offset=${offset}`);
    for (const r of out.records) rows.push([r.first_name, r.last_name, prettyPhone(r.phone), r.email, r.street, r.city, r.state, r.zip, r.vehicle, r.plate, dateTime(r.created_at), r.signed_at ? dateTime(r.signed_at) : '', r.practice ? 'yes' : '', r.id]);
    offset = out.next;
  }
  const a = h('a', { href: URL.createObjectURL(new Blob([`\ufeff${rows.map((r) => r.map(cell).join(',')).join('\r\n')}`], { type: 'text/csv' })), download: 'bridger-bayworks-people.csv' });
  document.body.append(a); a.click(); a.remove();
}

async function enter() {
  $('#login').hidden = true;
  $('#app').hidden = false;
  view('people');
  await Promise.all([load(), backup()]);
}

// Tapping a different private link while the page is already open.
window.addEventListener('hashchange', () => location.reload());
for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', guard(async () => { view(b.dataset.view); if (b.dataset.view === 'people') await load(); if (b.dataset.view === 'backup') await backup(); }));
for (const b of document.querySelectorAll('[data-status]')) b.addEventListener('click', guard(async () => { filter = b.dataset.status; for (const x of document.querySelectorAll('[data-status]')) x.setAttribute('aria-pressed', String(x === b)); await load(); }));
let wait;
$('#q').addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(guard(() => load()), 250); });
$('#older').addEventListener('click', guard(() => load(true)));
$('#csv').addEventListener('click', guard(csv));
formTab();
if (token) guard(enter)(); else lockedOut();
