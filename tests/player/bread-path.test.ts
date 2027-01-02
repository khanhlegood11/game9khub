/**
 * 8 Chặng Đường Bánh Thánh (docs/nghiep-vu/167-tam-chang-duong-banh.md): the third own game the owner allowed to tell
 * this story (docs/quy-tac/02, A6, 2/1/2027 — the exception widened from two games the same day). What stays of
 * A6 is checked here: points come from stopping to share only, the story is told in plain words without chapter
 * and verse, and nothing asks or rewards belief.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ownGames } from '../../src/data/own-games';

const require = createRequire(import.meta.url);
const DIR = 'public/g/bread-path/';
const read = (f: string) => readFileSync(f, 'utf8');
const C = require('../../public/g/bread-path/core.js');
const TEXT = require('../../public/g/bread-path/text.js') as { intro: string[]; name: string[][]; tell: string[][]; short: string[][]; approach: string[]; miss: string[]; refill: string[]; end: string[] };

test('eight stages from the book, each with its own video timestamp', () => {
    assert.equal(C.STAGES, 8);
    assert.deepEqual(C.VIDEO_T, [259, 426, 878, 1131, 1501, 2480, 3024, 4463]);
    assert.equal(TEXT.name.length, 8);
    assert.equal(TEXT.tell.length, 8);
    assert.equal(C.PEOPLE.reduce((n: number, s: string) => n + s.length, 0), 53);
});

test('the basket always holds enough until the next refill', () => {
    for (let s = 0; s < C.STAGES; s++) {
        let b = 0, f = 0;
        C.peopleOf(s).forEach((po: { b: number; f: number }, i: number) => {
            b += po.b; f += po.f;
            assert.ok(b <= C.CAPB && f <= C.CAPF, `stage ${s + 1} segment before person ${i + 1}`);
            if (i + 1 === C.REFILL_AFTER[s]) { b = 0; f = 0; }
        });
        assert.ok(C.endX(s) > C.peopleOf(s).at(-1).x, `stage ${s + 1} road runs past its last person`);
    }
});

test('points come from stopping to share alone: fifty base, up to fifty more for the centre of the ring', () => {
    assert.equal(C.pointsFor(0), 100);
    assert.equal(C.pointsFor(C.ZONE / 2), 75);
    assert.equal(C.pointsFor(C.ZONE), 50);
    assert.equal(C.pointsFor(C.ZONE + 1), 0);
    const states = C.PEOPLE[0].split('').map(() => 0);
    assert.equal(C.personInZone(0, states, C.peopleOf(0)[0].x), 0);
    assert.equal(C.personInZone(0, states, C.peopleOf(0)[0].x + C.ZONE + 1), -1);
    const js = ['game.js', 'core.js'].map((f) => read(DIR + f)).join('\n');
    assert.doesNotMatch(js, /quiz|question|câu hỏi|đúng sai|answer/i);
    assert.equal(js.match(/G9K\.roundEnd\(score, /g)?.length, 1);
});

test('the story: plain words in Vietnamese and English, no chapter and verse, no call to believe', () => {
    const all = [TEXT.intro, TEXT.approach, TEXT.miss, TEXT.refill, TEXT.end, ...TEXT.name, ...TEXT.tell, ...TEXT.short];
    for (const pair of all) {
        assert.equal(pair.length, 2);
        for (const s of pair) {
            assert.ok(s.trim().length >= 20 && s.length <= 200, s);
            assert.doesNotMatch(s, /\d+\s*[,:]\s*\d+|\b(Mt|Mc|Lc|Ga|Mk|Lk|Jn)\s*\d/, 'chapter and verse');
            assert.doesNotMatch(s, /["“”«»]/, 'no quotation');
            assert.doesNotMatch(s, /hãy tin|phải tin|bạn có tin|do you believe|you must believe|cầu nguyện|pray/i);
        }
    }
});

test('a save is checked before use, and says what "Đang chơi dở" may show', () => {
    assert.deepEqual(C.clean(null), { v: 1, done: 0, best: {}, now: null });
    const bad = C.clean({ done: 99, best: { 0: 99999, 8: 50 }, now: { s: 9, x: -5, st: [], sc: 10, b: 9, f: 9 } });
    assert.equal(bad.done, 8);
    assert.deepEqual(bad.best, { 0: C.stageMax(0) });
    assert.equal(bad.now, null);
    const mid = C.clean({ done: 1, now: { s: 1, x: 999999, st: [1, 2, 0, 0, 0, 0], sc: 9999, b: 99, f: -1 } });
    assert.equal(mid.now?.s, 1);
    assert.equal(mid.now?.x, C.endX(1));
    assert.equal(mid.now?.sc, 100);
    assert.equal(mid.now?.b, C.CAPB);
    assert.equal(mid.now?.f, 0);
    assert.deepEqual(C.label({ done: 3 }), { level: 4, score: 0, done: true });
});

test('the stage videos: chips and the in-stage strip load the segment at that stage, nothing before a tap', () => {
    const css = read(DIR + 'game.css');
    const js = read(DIR + 'game.js');
    assert.match(js, /youtube-nocookie\.com\/embed\//);
    assert.match(js, /C\.VIDEO_T\[s\]/);
    assert.match(js, /function startStage\(s, resume\) \{\s*vStop\(\);/, 'entering a stage stops the preview at once');
    assert.doesNotMatch(js, /vOpenedAt/, 'the preview never pauses the walk (owner bug report 2027-01-02)');
    const load = js.match(/function vLoad\(s\) \{[\s\S]*?\n    \}/)?.[0] ?? '';
    assert.doesNotMatch(load, /clearInterval|cancelAnimationFrame/, 'opening the video does not stop the boy');
    assert.match(js, /kept\.now = null;\s*\n\s*save\(\);/, 'finishing a stage clears the resume point');
    assert.doesNotMatch(css, /#vModal/, 'no popup styles');
    assert.match(css, /#videos\{display:flex/, 'the preview strip shows at every size');
});

test('the game is in the catalogue with its cover', () => {
    const g = ownGames.find((x) => x.id === 'g9k-bread-path');
    assert.ok(g, 'catalogue entry');
    assert.equal(g.url, '/g/bread-path/index.html');
    for (const f of ['index.html', 'game.js', 'core.js', 'art.js', 'text.js', 'game.css']) assert.ok(existsSync(DIR + f), f);
    assert.ok(existsSync('public/g/covers/bread-path.png'), 'cover');
    assert.ok(existsSync('public/g/covers/bread-path.webp'), 'cover webp');
    assert.ok(existsSync('public/g/covers/bread-path-320.webp'), 'cover small');
});
