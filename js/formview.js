import { h } from './dom.js';

const block = (t) => (t.list ? h('ul', {}, t.list.map((x) => h('li', {}, x))) : t.b ? h('p', {}, h('strong', {}, t.b)) : h('p', {}, t));

export const formNodes = (form) => [
  h('p', { class: 'party' }, `${form.shop}, ${form.address}`),
  h('p', {}, h('strong', {}, form.notice)),
  h('p', {}, form.intro),
  ...form.sections.flatMap((s, i) => [h('h2', {}, `${i + 1}. ${s.title}`), ...s.items.map(block)]),
  h('h2', {}, form.closing.title), ...form.closing.items.map(block),
];
