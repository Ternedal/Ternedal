import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const root = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const projects = runInNewContext(read('projects.js') + '\nprojects');
const products = projects.filter(p => p.page);
const pages = new Set(products.map(p => p.page));
assert.ok(pages.size > 0);
assert.equal(pages.size, products.length, 'Two products share a page');
assert.equal(new Set(projects.map(p => p.repo)).size, projects.length, 'Duplicate repo');

const covers = new Set();
for (const {repo,cover} of projects) {
  assert.match(cover, /^[a-z0-9-]+$/, 'Missing or invalid cover for ' + repo);
  assert.ok(!covers.has(cover), 'Reused cover for ' + repo);
  covers.add(cover);
  const bytes = readFileSync(new URL('assets/' + cover + '.webp',root));
  assert.equal(bytes.toString('ascii',0,4),'RIFF',repo);
  assert.equal(bytes.toString('ascii',8,12),'WEBP',repo);
  assert.equal(bytes.readUInt32LE(4) + 8,bytes.length,'Incomplete cover for ' + repo);
}

const demos = runInNewContext(read('demos.js') + '\ndemos', {
  $: () => null,
  document: { addEventListener() {} }
});
assert.deepEqual([...demos.keys()].sort(), Array.from(products, p => p.repo).sort());

const relations = runInNewContext(read('relations.js') + '\nrelations');
const graph = new Map(projects.map(p => [p.repo,new Set()]));
for (const [a,b,kind,description] of relations) {
  assert.ok(graph.has(a) && graph.has(b) && a!==b, 'Invalid pair ' + a + '/' + b);
  assert.ok(['bruger','tema'].includes(kind) && description.trim(), 'Missing relation type or text');
  assert.ok(!graph.get(a).has(b), 'Repeated pair ' + a + '/' + b);
  graph.get(a).add(b);
  graph.get(b).add(a);
}
const reachable = new Set(['Kaliv']);
for (const repo of reachable) {
  for (const related of graph.get(repo)) reachable.add(related);
}
assert.equal(reachable.size, projects.length, 'Disconnected project map');

const next = new Map();
for (const { page, repo, cover } of products) {
  const html = read(page);
  assert.ok(html.includes('data-product="' + repo + '"'), page);
  assert.ok(html.includes('src="assets/' + cover + '.webp"'), page);
  assert.ok(html.includes('id="workbench"'), page);
  assert.ok(html.includes('href="index.html#katalog"'), page);
  assert.ok(html.includes('href="kort.html#' + repo + '"'), page);
  next.set(page, html.match(/class="next" href="([^"]+)"/)?.[1]);
}
const start = products[0].page;
let current = start;
for (let i = 0; i < products.length; i++) {
  assert.ok(next.has(current), 'Broken or repeated page ' + current);
  const target = next.get(current);
  next.delete(current);
  current = target;
}
assert.equal(current, start, 'The tour must link back to the first product');

for (const page of ['index.html', 'kort.html', ...pages]) {
  const html = read(page);
  for (const [, link] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(link, new URL(page, root));
    if (url.protocol === 'https:') continue;
    assert.ok(url.href.startsWith(root.href), link);
    assert.ok(statSync(url).isFile(), link);
    if (url.pathname.endsWith('.js')) new Script(read(url), { filename: link });
    if (url.hash === '#katalog') assert.ok(read('site.js').includes("'#katalog'"));
    else if (url.pathname.endsWith('/kort.html') && url.hash && !link.startsWith('#')) {
      assert.ok(graph.has(url.hash.slice(1)), link);
    } else if (url.hash) assert.ok(read(url).includes('id="' + url.hash.slice(1) + '"'), link);
  }
}
console.log('OK · ' + projects.length + ' projekter · ' + pages.size + ' produktsider · ' + relations.length + ' forbindelser');
