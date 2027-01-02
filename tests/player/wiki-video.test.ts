/**
 * Wiki YouTube links (wiki pages' Markdown videos, e.g. the glass-story page's “Nghe video kể đoạn này
 * ở mốc …” links): pressed, the preview opens inline on the page under the link — never as a popup over
 * it (owner, 2/1/2027). Nothing calls YouTube before the press, and without JavaScript the link stays a
 * plain link out to YouTube.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f: string) => readFileSync(f, 'utf8');
const TSX = 'src/components/wiki/youtube-preview.tsx';

test('a pressed wiki video link plays in the page flow, not in a popup', () => {
    const tsx = read(TSX);
    assert.doesNotMatch(tsx, /createPortal|role="dialog"|aria-modal|aria-haspopup/, 'no popup dialog');
    assert.doesNotMatch(tsx, /body\.style\.overflow/, 'the page is never scroll-locked behind a preview');
    assert.match(tsx, /aria-expanded=\{open\}/);
    assert.match(tsx, /\{open && \(/, 'the player mounts only after the press, right under the link');
    assert.match(tsx, /src=\{youtubeEmbedUrl\(video\)\}/, 'the embed starts at the link’s own moment');
    assert.match(tsx, /e\.preventDefault\(\)/, 'with JavaScript the press opens the preview instead of leaving for YouTube');
    assert.match(tsx, /'Escape'/, 'Escape closes the inline preview');
});

test('without JavaScript it is still a plain link out to YouTube', () => {
    const tsx = read(TSX);
    assert.match(tsx, /href=\{href\}/);
    assert.match(tsx, /target="_blank"/);
    assert.match(tsx, /rel="noopener nofollow"/);
});
