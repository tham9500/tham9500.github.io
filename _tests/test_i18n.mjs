// node _tests/test_i18n.mjs   (folders starting with _ are not published by GitHub Pages)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '').replace(/[\s\S]*<body>/, '');
const document = { querySelectorAll: () => [], querySelector: () => ({ addEventListener() {} }), documentElement: {} };
const TH = runInNewContext(read('i18n.js') + '\n;TH', { document });
const EN = {};
let labels = 0;

for (const [, , attrs, ref, text, close] of html.matchAll(/<(\w+)\b([^>]*\sdata-i18n="([^"]+)"[^>]*)>([^<]*)(<\/\1>)?/g)) {
  const [key, attr] = ref.split('@');
  if (attr) labels++;
  else assert.ok(close, ref + ': has child markup, textContent would delete it');
  const en = attr ? attrs.match(new RegExp('\\s' + attr + '="([^"]*)"'))?.[1] : text.trim();
  assert.ok(en, ref + ': no English source');
  assert.equal(EN[key] ?? en, en, key + ': one key, two English texts');
  EN[key] = en;
}
assert.deepEqual(Object.keys(TH).sort(), Object.keys(EN).sort());

for (const [key, th] of Object.entries(TH)) {
  assert.ok(th.trim() && th !== EN[key], key + ': not translated');
  assert.doesNotMatch(th, /ผม|ฉัน|ครับ|ค่ะ/, key + ': pronoun or particle');
  for (const n of EN[key].match(/\d+/g) ?? []) assert.ok((th.match(/\d+/g) ?? []).includes(n), key + ': lost number ' + n);
}

// text that stays English on purpose
const rest = html.replace(/<div class="proj-tags">.*?<\/div>/g, '').replace(/<button class="lang-toggle"[\s\S]*?<\/button>/, '')
  .replace(/<(\w+)\b[^>]*\sdata-i18n="[^"@]+"[^>]*>[^<]*<\/\1>/g, '').split(/<[^>]+>/).map((s) => s.trim()).filter(Boolean);
assert.equal(labels, 11, 'descriptive aria-label/alt with data-i18n');
assert.equal(rest.length, 39, 'text without data-i18n:\n' + rest.join('\n'));
