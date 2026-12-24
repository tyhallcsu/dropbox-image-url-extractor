const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const src = fs.readFileSync(path.join(__dirname, '..', 'dropbox-image-bulk-url-extractor'), 'utf8');
const mod = { exports: {} };
new Function('module', src)(mod);
const { getImageLinks, toRawUrl, NOT_FOUND_MESSAGE } = mod.exports;

const load = name => new JSDOM(fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8'),
    { url: 'https://www.dropbox.com/scl/fo/fake/fake' }).window.document;

test('new-style links: dedupes, skips folders, converts &dl=0 to raw=1', () => {
    assert.deepStrictEqual(getImageLinks(load('folder-new.html')), [
        'https://www.dropbox.com/scl/fi/aaa111/one.jpg?rlkey=FAKEKEY&raw=1',
        'https://www.dropbox.com/scl/fi/bbb222/two.png?rlkey=FAKEKEY&st=fake&raw=1'
    ]);
});

test('old-style links still work', () => {
    assert.deepStrictEqual(getImageLinks(load('folder-old.html')),
        ['https://www.dropbox.com/s/abc123/old.jpg?raw=1']);
});

test('page with no file links returns nothing', () => {
    assert.deepStrictEqual(getImageLinks(load('empty-signed-in.html')), []);
});

test('toRawUrl rejects non-dropbox and invalid hrefs', () => {
    assert.strictEqual(toRawUrl('https://example.com/s/x?dl=0'), null);
    assert.strictEqual(toRawUrl('http://'), null);
});

test('not-found message mentions signing out and a public share link', () => {
    assert.match(NOT_FOUND_MESSAGE, /Sign out/);
    assert.match(NOT_FOUND_MESSAGE, /public share link/);
});
