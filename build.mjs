import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const path = name => new URL(name, import.meta.url);
const read = name => readFileSync(path(name), 'utf8');
const lock = JSON.parse(read('banner.lock.json'));
for (const file of ['templates/banner.html', 'templates/banner.css', 'assets/couple.png']) {
  const data = file.endsWith('.png') ? readFileSync(path(file)) : read(file).replaceAll('\r\n', '\n');
  if (createHash('sha256').update(data).digest('hex') !== lock[file]) {
    throw Error('Approved banner changed in ' + file + '. Restore the approved file before building.');
  }
}

const sections = ['head', 'header', 'banner', 'invitation', 'story', 'festivities', 'venue', 'closing', 'end'];
const paper = read('templates/paper.svg');
const border = read('templates/alpana-border.svg');
const ornaments = ['left','right'].map(side => border.replaceAll('BORDER_ID', 'vine-' + side)).join('');
const html = sections.map(name => {
  const part = read('templates/' + name + '.html').replace('<!-- theme switch -->', () => read('templates/themes.html')).replace('<!-- farewell border -->', () => ornaments.replaceAll('vine-', 'farewell-')).replace('<!-- alpana -->', () => ornaments).replace('<!-- event icons -->', () => read('templates/event-icons.svg'));
  if (name === 'banner') return part;
  const divider = !part.startsWith('<section') ? '' : '<div class="zari" aria-hidden="true"></div>\n';
  return divider + part.replace(/^<(?:section|header)\b[^>]*>/, opening =>
    opening + '\n' + paper.replaceAll('PAPER_ID', 'paper-' + name));
}).join('');
const css = read('templates/base.css') + read('templates/banner.css');
for (const [file, content] of Object.entries({'index.html': html, 'style.css': css})) {
  if (process.argv.includes('--check')) {
    if (read(file) !== content) throw Error(file + ' is stale. Run node build.mjs');
  } else {
    writeFileSync(path(file), content);
  }
}
console.log('Approved banner verified. Static page is current.');
