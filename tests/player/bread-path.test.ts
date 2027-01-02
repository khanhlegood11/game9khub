/**
 * 8 Chặng Đường Bánh Thánh (docs/nghiep-vu/167-tam-chang-duong-banh.md): the third own game the owner allowed to tell
 * this story (docs/quy-tac/02, A6, 2/1/2027 — the exception widened from two games the same day). Since the owner
 * redirect of 2/1/2027 evening the walk follows the story itself: each stage is its own 2D map of the place where
 * its events happen, the player taps the story places in the order the boy passes them, and the stage video plays
 * on continuously across stages like in the glass windows game. What stays of A6 is checked here: the story is
 * told in plain words without chapter and verse, and nothing asks or rewards belief.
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
const TEXT = require('../../public/g/bread-path/text.js') as { intro: string[]; name: string[][]; tell: string[][]; short: string[][]; beats: string[][][][]; approach: string[]; end: string[] };
const ART = require('../../public/g/bread-path/art.js') as { beatProp: (k: string) => string; makePath: (s: number, total: number) => { cum: number[] } };

test('eight stages from the book, each with its own video timestamp', () => {
    assert.equal(C.STAGES, 8);
    assert.deepEqual(C.VIDEO_T, [259, 426, 878, 1131, 1501, 2480, 3024, 4463]);
    assert.equal(TEXT.name.length, 8);
    assert.equal(TEXT.tell.length, 8);
});

test('every stage is its own map with four story markers drawn from art', () => {
    assert.equal(C.BEATS, 4);
    for (let s = 0; s < C.STAGES; s++) {
        const beats = C.beatsOf(s);
        assert.equal(beats.length, 4, `stage ${s + 1}`);
        assert.ok(C.endX(s) > beats.at(-1).x, `stage ${s + 1} path runs past its last marker`);
        assert.equal(TEXT.beats[s].length, 4);
        TEXT.beats[s].forEach((row: string[]) => {
            assert.equal(row.length, 5);
            assert.ok(ART.beatProp(row[0]).length > 60, `marker icon ${row[0]} of stage ${s + 1}`);
        });
        const path = ART.makePath(s, C.endX(s));
        assert.ok(Math.abs(path.cum.at(-1)! - C.endX(s)) <= 1, `stage ${s + 1} winding path is rescaled to the scored length`);
    }
});

test('the places are tapped in road order for a flat hundred each; the boy never walks on his own', () => {
    assert.equal(C.MARKER_POINTS, 100);
    assert.equal(C.stageMax(0), 400);
    assert.equal(C.nextOf([0, 0, 0, 0]), 0);
    assert.equal(C.nextOf([1, 0, 0, 0]), 1);
    assert.equal(C.nextOf([1, 1, 1, 0]), 3);
    assert.equal(C.nextOf([1, 1, 1, 1]), -1);
    const js = ['game.js', 'core.js'].map((f) => read(DIR + f)).join('\n');
    assert.doesNotMatch(js, /quiz|question|câu hỏi|đúng sai|answer/i);
    assert.doesNotMatch(js, /CAPB|CAPF|REFILL|beatInZone|pointsFor|C\.ZONE/, 'the timed ring and the old serving economy are gone (owner redirects 2027-01-02)');
    assert.match(js, /function tapBeat\(i\)/, 'tapping a marker is the move');
    assert.match(js, /walkingTo = i;/, 'the boy walks only toward the tapped marker');
    assert.equal(js.match(/G9K\.roundEnd\(score, /g)?.length, 1);
});

test('the story: plain words in Vietnamese and English, no chapter and verse, no call to believe', () => {
    const pairs: string[][] = [TEXT.intro, TEXT.approach, TEXT.end, ...TEXT.name, ...TEXT.tell, ...TEXT.short];
    for (const stage of TEXT.beats) for (const row of stage) pairs.push([row[3], row[4]]);
    for (const pair of pairs) {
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
    assert.deepEqual(C.clean(null), { v: 3, done: 0, best: {}, now: null });
    const bad = C.clean({ v: 3, done: 99, best: { 0: 99999, 8: 50 }, now: { s: 9, x: -5, st: [], sc: 10 } });
    assert.equal(bad.done, 8);
    assert.deepEqual(bad.best, { 0: C.stageMax(0) });
    assert.equal(bad.now, null);
    const mid = C.clean({ v: 3, done: 1, now: { s: 1, x: 999999, st: [1, 2, 0, 0], sc: 9999 } });
    assert.equal(mid.now?.s, 1);
    assert.equal(mid.now?.x, C.endX(1));
    assert.equal(mid.now?.sc, 100);
    const old = C.clean({ v: 2, done: 5, best: { 0: 400 }, now: { s: 1, x: 10, st: [1, 1, 1, 1], sc: 400 } });
    assert.deepEqual(old, { v: 3, done: 0, best: {}, now: null });
    assert.deepEqual(C.label(C.clean({ v: 3, done: 3 })), { level: 4, score: 0, done: true });
});

test('the stage videos play on across stages like in the glass windows game; only Close or home stops them', () => {
    const css = read(DIR + 'game.css');
    const js = read(DIR + 'game.js');
    assert.match(js, /youtube-nocookie\.com\/embed\//);
    assert.match(js, /C\.VIDEO_T\[s\]/);
    const startStage = js.match(/function startStage\(s, resume\) \{[\s\S]*?\n    \}/)?.[0] ?? '';
    assert.doesNotMatch(startStage, /vStop\(\)/, 'entering a stage never stops the video (owner redirect 2027-01-02 evening)');
    const show = js.match(/function show\(head, story, points, button, then, from\) \{[\s\S]*?\n    \}/)?.[0] ?? '';
    assert.doesNotMatch(show, /vStop\(\)/, 'the telling card never stops the video either');
    assert.match(js, /function home\(\) \{[\s\S]*?\n        vStop\(\);/, 'going home stops the video');
    assert.match(js, /classList\.toggle\('now', i === stage\)/, 'the chip of the current stage is marked while another segment plays');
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
