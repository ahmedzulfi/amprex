const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
test('website footer submits to the Kit form while contact keeps its existing API route', () => {
  const pages = require('../site/content');
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page.path.slice(1), 'index.html'), 'utf8');
    assert.equal((html.match(/910122e22f\/index\.js/g) || []).length, 1, page.path);
    assert.doesNotMatch(html, /<form data-newsletter action="\/api\/contact"/);
    assert.match(html, /Get The Founder Marketing Note by email/);
  }
  const contact = fs.readFileSync(path.join(root, 'contact/index.html'), 'utf8');
  assert.match(contact, /<form[^>]*data-pilot-form[^>]*action="\/api\/contact"/);
});
test('newsletter conversion fires only after successful Kit response and only once', () => {
  let listener, mutation, success = null, calls = [];
  const area = {
    addEventListener: (_event, cb) => { listener = cb; },
    querySelector: () => success
  };
  vm.runInNewContext(fs.readFileSync(path.join(root,'assets/site/newsletter.js'),'utf8'), {
    document: {querySelector:()=>area},
    window: {crypto:{randomUUID:()=> 'test-newsletter-event'}, amprexTracking:{conversion:(...args)=>calls.push(args)}},
    MutationObserver: class {constructor(cb){mutation=cb;} observe(){}}
  });
  listener({target:{matches:()=>true}});
  mutation();
  assert.equal(calls.length, 0);
  success = {textContent:"You're subscribed!"};
  mutation(); mutation();
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0], ['newsletter','test-newsletter-event']);
});