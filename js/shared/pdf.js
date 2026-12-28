// The signed form as a PDF. Built on the device, from the sealed record.
import { PDFDocument, StandardFonts, rgb } from '../../vendor/pdf-lib-1.17.1.esm.min.js';
import { clockTime, dateTime, longDate, prettyPhone } from './rules.js';

export const pdfName = (r) => `${`${r.contact.last_name}-${r.contact.first_name}`.replace(/[^\p{L}\p{N}-]+/gu, '-')}-liability-form-${(r.signed_at || '').slice(0, 10)}${r.practice ? '-PRACTICE' : ''}.pdf`;

export async function buildPdf(r) {
  const doc = await PDFDocument.create();
  doc.setTitle(`${r.form.title}: ${r.contact.first_name} ${r.contact.last_name}`);
  const body = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const okChars = new Set(body.getCharacterSet());
  const safe = (s) => [...String(s ?? '').normalize('NFC')].map((ch) => (okChars.has(ch.codePointAt(0)) ? ch : '?')).join('');
  const navy = rgb(0.106, 0.145, 0.255);
  const gray = rgb(0.35, 0.38, 0.45);
  const W = 612; const H = 792; const M = 54;
  let page; let y;
  const newPage = () => { page = doc.addPage([W, H]); y = H - M; };
  const need = (n) => { if (y - n < M + 14) newPage(); };
  const text = (value, { font = body, size = 10.5, x = M, gap = 5, color = navy } = {}) => {
    const max = W - M - x;
    let line = '';
    const out = () => { need(size * 1.35); page.drawText(line, { x, y: y - size, size, font, color }); y -= size * 1.35; line = ''; };
    for (let word of safe(value).split(/\s+/).filter(Boolean)) {
      if (line && font.widthOfTextAtSize(`${line} ${word}`, size) > max) out();
      while (font.widthOfTextAtSize(word, size) > max) { // one very long word
        let n = word.length;
        while (n > 1 && font.widthOfTextAtSize(word.slice(0, n), size) > max) n -= 1;
        line = word.slice(0, n); word = word.slice(n); out();
      }
      line = line ? `${line} ${word}` : word;
    }
    if (line) out();
    y -= gap;
  };
  const block = (t) => {
    if (t.list) { for (const x of t.list) { need(16); page.drawText('\u2022', { x: M + 8, y: y - 10.5, size: 10.5, font: body, color: navy }); text(x, { x: M + 18, gap: 1.5 }); } y -= 3; }
    else if (t.b) text(t.b, { font: bold });
    else text(t);
  };
  newPage();
  if (r.practice) text('PRACTICE COPY. This was a test of the form and is not a real agreement.', { font: bold, size: 11, color: rgb(0.7, 0.15, 0.12), gap: 8 });
  text(r.form.shop, { font: bold, size: 16, gap: 0 });
  text(r.form.address, { size: 9.5, color: gray, gap: 10 });
  text(r.form.title.toUpperCase(), { font: bold, size: 14, gap: 4 });
  text(r.form.notice, { font: bold, gap: 8 });
  const c = r.contact;
  text(`Name: ${c.first_name} ${c.last_name}`, { gap: 1 });
  text(`Phone: ${prettyPhone(c.phone)}     Email: ${c.email}`, { gap: 1 });
  text(`Address: ${c.street}, ${c.city}, ${c.state} ${c.zip}`, { gap: 1 });
  text(`Vehicle year / make / model: ${c.vehicle}`, { gap: 1 });
  text(`License plate: ${c.plate}`, { gap: 1 });
  text(`Date / time: ${dateTime(r.signed_at)}`, { gap: 10 });
  text(r.form.intro, { gap: 8 });
  r.form.sections.forEach((s, i) => {
    need(48);
    text(`${i + 1}. ${s.title}`, { font: bold, size: 11.5, gap: 3 });
    s.items.forEach(block);
    y -= 5;
  });
  need(330); // the acknowledgment and the signature stay on one page
  text(r.form.closing.title, { font: bold, size: 13, gap: 5 });
  r.form.closing.items.forEach(block);
  y -= 4;
  text(`[X] ${r.form.adult}`, { gap: 2 });
  text(`[X] ${r.form.consent}`, { gap: 12 });
  const png = await doc.embedPng(r.signature);
  const k = Math.min(230 / png.width, 60 / png.height);
  page.drawImage(png, { x: M, y: y - png.height * k, width: png.width * k, height: png.height * k });
  y -= png.height * k + 4;
  page.drawLine({ start: { x: M, y }, end: { x: M + 260, y }, thickness: 0.8, color: navy });
  y -= 4;
  text(`${c.first_name} ${c.last_name}`, { font: bold, gap: 1 });
  text(`Date: ${longDate(r.signed_at)}     Time: ${clockTime(r.signed_at)}`, { gap: 1 });
  text(`Vehicle: ${c.vehicle}, plate ${c.plate}`, { gap: 12 });
  // The paper form has these lines. They stay blank for Max to sign by hand if he wants to.
  text('Bridger Bayworks Representative: ______________________________', { gap: 6 });
  text('Representative Signature: ______________________________     Date: ______________', { gap: 12 });
  for (const line of [
    `Signed electronically ${dateTime(r.signed_at)} (${r.signature_method} signature). Device: ${r.device}. Internet address: ${r.ip || 'not recorded'}.`,
    `Record ${r.id}. Form version ${r.form.version}.`,
    `Record fingerprint (SHA-256): ${r.seal_sha256}`,
  ]) text(line, { size: 8, color: gray, gap: 1 });
  const pages = doc.getPages();
  pages.forEach((p, i) => p.drawText(`Page ${i + 1} of ${pages.length}`, { x: W - M - 55, y: 30, size: 8, font: body, color: gray }));
  return doc.save();
}

export function savePdf(bytes, name) {
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
