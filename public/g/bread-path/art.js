/** 8 Chặng Đường Bánh Thánh · bản đồ 2D nhìn từ trên và hình mốc chuyện. Tự vẽ bằng SVG, cùng phong cách phẳng viền đậm với hai game kể chuyện trước. Mỗi chặng là một bản đồ của nơi câu chuyện diễn ra; em bé đi theo đường mòn quanh co (đường thẳng hoá thành khoảng cách ở core.js). */
(function (root) {
    'use strict';
    var INK = '#23203a', SKIN = '#f0c39c';
    function r(n) { return Math.round(n * 10) / 10; }
    function mulberry(seed) {
        return function () {
            seed |= 0; seed = seed + 0x6D2B79F5 | 0;
            var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }
    function E(cx, cy, rx, ry, fill, extra) { return '<ellipse cx="' + r(cx) + '" cy="' + r(cy) + '" rx="' + r(rx) + '" ry="' + r(ry) + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
    function C(cx, cy, rr, fill, extra) { return '<circle cx="' + r(cx) + '" cy="' + r(cy) + '" r="' + r(rr) + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
    function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
    function Rect(x, y, w, h, fill, rx, extra) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" rx="' + r(rx || 0) + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
    function POLY(pts, fill) { return '<polygon points="' + pts + '" fill="' + fill + '"/>'; }
    function LN(x1, y1, x2, y2, stroke, w) { return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" stroke="' + stroke + '" stroke-width="' + r(w) + '" stroke-linecap="round"/>'; }
    /** A stroked path that beats the page rule for paths in #stage (ink outline): the style carries its own colour. */
    function SP(d, stroke, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + r(w) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra ? ' ' + extra : '') + '/>'; }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

    /* ---------- đường mòn quanh co của từng chặng ---------- */
    function makePath(stage, total) {
        var rnd = mulberry(stage * 7919 + 104729), pts = [{ x: 150, y: 625 }], i, x = 150, y = 625, n = 6;
        for (i = 1; i <= n; i++) {
            x = 150 + 2350 * i / n;
            y = Math.max(230, Math.min(1020, y + (rnd() - 0.52) * 640));
            pts.push({ x: x, y: y });
        }
        var raw = 0, seg = [], a, b;
        for (i = 0; i < pts.length - 1; i++) { seg[i] = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y); raw += seg[i]; }
        var f = total / raw, cum = [0];
        for (i = 0; i < pts.length - 1; i++) {
            pts[i + 1].x = pts[0].x + (pts[i + 1].x - pts[0].x) * f;
            pts[i + 1].y = pts[0].y + (pts[i + 1].y - pts[0].y) * f;
            cum.push(cum[i] + seg[i] * f);
        }
        var maxX = 0, maxY = 0;
        pts.forEach(function (p) { maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y); });
        return { pts: pts, cum: cum, total: total, worldW: r(maxX + 200), worldH: r(Math.max(maxY + 200, 780)) };
    }
    function posAt(path, d) {
        d = Math.max(0, Math.min(path.total, d));
        var i = 0;
        while (i < path.cum.length - 2 && path.cum[i + 1] < d) i++;
        var a = path.pts[i], b = path.pts[i + 1], span = Math.max(1, path.cum[i + 1] - path.cum[i]), t = (d - path.cum[i]) / span;
        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, ang: Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI };
    }
    function perpOf(angDeg) { var a = angDeg * Math.PI / 180; return { x: -Math.sin(a), y: Math.cos(a) }; }
    function distToPath(x, y, pts) {
        var best = Infinity, i, a, b, vx, vy, wx, wy, t, dx, dy;
        for (i = 0; i < pts.length - 1; i++) {
            a = pts[i]; b = pts[i + 1]; vx = b.x - a.x; vy = b.y - a.y; wx = x - a.x; wy = y - a.y;
            t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / Math.max(1, vx * vx + vy * vy)));
            dx = wx - vx * t; dy = wy - vy * t; best = Math.min(best, Math.hypot(dx, dy));
        }
        return best;
    }

    /* ---------- hình nhỏ dùng chung ---------- */
    function star4(cx, cy, s, fill) {
        var d = '', i, ang, rr;
        for (i = 0; i < 8; i++) { ang = i * Math.PI / 4 - Math.PI / 2; rr = i % 2 ? s * 0.38 : s; d += (i ? 'L' : 'M') + r(cx + Math.cos(ang) * rr) + ' ' + r(cy + Math.sin(ang) * rr) + ' '; }
        return P(d + 'Z', fill);
    }
    function houseAt(x, y, rot, s, wall, roof, roof2) {
        return '<g transform="translate(' + r(x) + ' ' + r(y) + ') rotate(' + r(rot) + ') scale(' + r(s) + ')">'
            + Rect(-27, -19, 54, 38, wall, 3)
            + POLY('-33,-23 33,-23 25,0 -25,0', roof)
            + POLY('-25,0 25,0 33,22 -33,22', roof2)
            + P('M-26 0 L26 0', 'none', 'style="stroke:' + INK + ';stroke-width:2.4"')
            + Rect(12, -15, 8, 8, '#9a938c', 1)
            + Rect(-6, 19, 12, 5, '#8a6a44', 1)
            + '</g>';
    }
    function treeAt(x, y, s, c1, c2) {
        return '<g transform="translate(' + r(x) + ' ' + r(y) + ') scale(' + r(s) + ')">'
            + C(0, 0, 4.5, '#7a5230')
            + C(-13, 7, 12, c2) + C(13, 8, 12, c2) + C(3, -12, 12, c1) + C(0, 0, 15, c1)
            + '</g>';
    }
    function rockAt(x, y, s, rot, v) {
        var shapes = ['-26,8 -14,-16 6,-20 24,-6 26,12 8,20 -12,18', '-22,14 -24,-8 -4,-18 18,-12 26,6 10,18 -8,20', '-28,4 -10,-18 14,-14 26,2 14,18 -16,16'];
        return '<g transform="translate(' + r(x) + ' ' + r(y) + ') rotate(' + r(rot) + ') scale(' + r(s) + ')">'
            + POLY(shapes[v % 3], '#9a938c')
            + POLY('-14,-8 4,-14 12,-2 0,4 -12,2', '#b3aca2')
            + '</g>';
    }
    function bread(x, y, s) {
        return '<g transform="translate(' + r(x) + ' ' + r(y) + ') scale(' + r(s) + ')">'
            + E(0, 0, 11, 6.5, '#e8b96f')
            + P('M-5 -3 l2.4 4.8 M1 -3.6 l2.4 4.8', 'none', 'style="stroke:#b3813c;stroke-width:1.6"')
            + '</g>';
    }
    function fish(x, y, s) {
        return '<g transform="translate(' + r(x) + ' ' + r(y) + ') scale(' + r(s) + ')">'
            + E(0, 0, 10, 5, '#7fb6d9')
            + POLY('9,0 15,-4.5 15,4.5', '#5b97c4')
            + C(-5, -1, 1.3, INK)
            + '</g>';
    }

    /* ---------- cảnh bản đồ của một chặng ---------- */
    var PAL = [
        { g: '#cfe0a4', patch: ['#bcd98f', '#a9cf7d', '#e6d9a8'], houses: 5, trees: 7, tc: ['#5da24a', '#4c8a3d'] },
        { g: '#55679b', patch: ['#49598a', '#61739f', '#42517c'], houses: 5, trees: 3, tc: ['#3c4f7d', '#32436b'], night: true, wall: ['#5b6d9e', '#4c5e8c'], roof: ['#46598a', '#3a4a76'] },
        { g: '#d3e2a6', patch: ['#bcd98f', '#e2d194', '#a9cf7d'], houses: 5, trees: 6, tc: ['#5da24a', '#4c8a3d'] },
        { g: '#c9d69a', patch: ['#b5c984', '#dccf9a', '#a9bd76'], houses: 0, trees: 5, tc: ['#5da24a', '#43763a'], water: 'river' },
        { g: '#bcd98f', patch: ['#a9cf7d', '#cfe0a4', '#e6d9a8'], houses: 6, trees: 6, tc: ['#5da24a', '#4c8a3d'], water: 'lakeTop' },
        { g: '#cfb896', patch: ['#c2a37e', '#bfae8e', '#d8c8a4'], houses: 0, trees: 2, tc: ['#6d8a4a', '#59763c'], rocks: 14 },
        { g: '#e3d3ac', patch: ['#d9c48f', '#cbb27e', '#ecd9ae'], houses: 9, trees: 4, tc: ['#5da24a', '#4c8a3d'], wall: true },
        { g: '#bdd3a2', patch: ['#a9cf7d', '#cfe0a4', '#e2d194'], houses: 2, trees: 6, tc: ['#5da24a', '#4c8a3d'], water: 'lakeBottom' },
    ];
    var WALLS = ['#efe0bd', '#e8d3a8', '#f2e7c8'], ROOFS = [['#b3613c', '#9d5636'], ['#c97e4f', '#b3613c'], ['#a3542a', '#8f4826']];

    function scene(stage, path, startLabel) {
        var pal = PAL[stage], W = path.worldW, H = path.worldH, rnd = mulberry(stage * 31 + 7), out = '', i, tries, x, y;
        out += Rect(0, 0, W, H, pal.g, 0);
        for (i = 0; i < 12; i++) {
            tries = 0;
            do { x = 80 + rnd() * (W - 160); y = 80 + rnd() * (H - 160); tries++; } while (distToPath(x, y, path.pts) < 120 && tries < 12);
            out += E(x, y, 90 + rnd() * 160, 55 + rnd() * 90, pal.patch[i % pal.patch.length], 'opacity=".55"');
        }
        if (pal.water === 'river') {
            var cx = W * 0.44, dL = '', dR = '', k, wy;
            for (k = 0; k <= 8; k++) { wy = -30 + (H + 60) * k / 8; dL += (k ? 'L' : 'M') + r(cx - 78 + Math.sin(k * 1.7 + stage) * 26) + ' ' + r(wy) + ' '; }
            for (k = 8; k >= 0; k--) { wy = -30 + (H + 60) * k / 8; dR += 'L' + r(cx + 78 + Math.sin(k * 1.7 + stage + 0.6) * 26) + ' ' + r(wy) + ' '; }
            out += P(dL + dR + 'Z', '#7fb6d9');
            for (i = 0; i < 9; i++) { out += E(cx - 40 + rnd() * 80, 60 + rnd() * (H - 120), 26 + rnd() * 30, 8 + rnd() * 7, '#9fcbe3', 'opacity=".8"'); }
        } else if (pal.water) {
            var lx = pal.water === 'lakeTop' ? W * 0.74 : W * 0.45, ly = pal.water === 'lakeTop' ? 150 : H + 20;
            out += E(lx, ly, pal.water === 'lakeTop' ? 430 : W * 0.52, pal.water === 'lakeTop' ? 145 : 215, '#8fc3dd', 'stroke="#5b97c4" stroke-width="3"');
            out += E(lx - 90, ly - 24, 200, 60, '#a8d2e8', 'opacity=".6"');
        }
        if (pal.night) {
            for (i = 0; i < 46; i++) out += C(30 + rnd() * (W - 60), 30 + rnd() * (H - 60), 1.4 + rnd() * 1.4, '#ffffff', 'opacity="' + r(0.35 + rnd() * 0.6) + '"');
            out += C(W * 0.68, 175, 36, '#ffd76a', 'opacity=".28"') + star4(W * 0.68, 175, 27, '#ffca3a');
        }
        if (pal.wall) {
            var wd = 'M' + r(W * 0.60) + ' 110 L' + r(W * 0.74) + ' ' + r(H * 0.32) + ' L' + r(W * 0.82) + ' ' + r(H * 0.52) + ' L' + r(W * 0.73) + ' ' + r(H * 0.72) + ' L' + r(W * 0.79) + ' ' + r(H - 110);
            out += SP(wd, '#b39a72', 26) + SP(wd, '#cbb086', 11);
        }
        var walls = pal.wall && pal.houses ? WALLS : WALLS, roofs = pal.roof || ROOFS;
        for (i = 0; i < pal.houses; i++) {
            tries = 0;
            do { x = 110 + rnd() * (W - 220); y = 110 + rnd() * (H - 220); tries++; } while (distToPath(x, y, path.pts) < 115 && tries < 20);
            var rp = roofs[i % roofs.length];
            out += houseAt(x, y, [0, 90, 180, 270][Math.floor(rnd() * 4)], 0.9 + rnd() * 0.35, walls[i % walls.length], rp[0], rp[1]);
        }
        for (i = 0; i < pal.trees; i++) {
            tries = 0;
            do { x = 90 + rnd() * (W - 180); y = 90 + rnd() * (H - 180); tries++; } while (distToPath(x, y, path.pts) < 85 && tries < 20);
            out += treeAt(x, y, 0.9 + rnd() * 0.7, pal.tc[i % 2], pal.tc[(i + 1) % 2]);
        }
        if (pal.rocks) {
            for (i = 0; i < pal.rocks; i++) {
                tries = 0;
                do { x = 90 + rnd() * (W - 180); y = 90 + rnd() * (H - 180); tries++; } while (distToPath(x, y, path.pts) < 80 && tries < 20);
                out += rockAt(x, y, 0.7 + rnd() * 0.9, Math.floor(rnd() * 360), i);
            }
        }
        var dpath = path.pts.map(function (p, j) { return (j ? 'L' : 'M') + r(p.x) + ' ' + r(p.y); }).join(' ') + ' ';
        out += '<path d="' + dpath + '" fill="none" stroke-linejoin="round" stroke-linecap="round" style="stroke:#a98a5f;stroke-width:52"/>';
        out += '<path d="' + dpath + '" fill="none" stroke-linejoin="round" stroke-linecap="round" style="stroke:#cdb184;stroke-width:38"/>';
        out += '<path d="' + dpath + '" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 30" style="stroke:#b3925e;stroke-width:5;opacity:.65"/>';
        out += '<g transform="translate(' + r(path.pts[0].x + 20) + ' ' + r(path.pts[0].y - 92) + ')"><text class="bloc big" style="text-anchor:start">' + esc(startLabel) + '</text></g>';
        out += '<rect x="4" y="4" width="' + r(W - 8) + '" height="' + r(H - 8) + '" fill="none" stroke="rgba(21,22,43,.28)" stroke-width="5"/>';
        return out;
    }

    /* ---------- nhân vật nhìn từ trên (mặt quay theo hướng đi) ---------- */
    function boyFigure(ph) {
        var f1 = ph ? -7 : 7, f2 = ph ? 7 : -7;
        return E(0, 4, 18, 11, 'rgba(21,22,43,.18)')
            + E(-13, f1, 6, 4, '#6e4f30') + E(-13, f2, 6, 4, '#6e4f30')
            + E(0, 0, 16, 12, '#c97e3a')
            + P('M-5 -11 L3 -11 L-3 11 L-11 11Z', '#a3542a')
            + C(9, 0, 8.5, SKIN)
            + P('M9 -8.5 A8.5 8.5 0 0 0 9 8.5 Z', '#5a4632')
            + P('M5 8 L2 13', 'none', 'style="stroke:' + SKIN + ';stroke-width:4.5"')
            + '<g class="bbasket" transform="translate(0 15)">'
            + P('M-11 -3 L11 -3 L8 9 L-8 9Z', '#b07f45')
            + Rect(-12, -7, 24, 5, '#8a5a33', 2)
            + E(-5, -6, 5, 3.4, '#e8b96f') + E(4, -6, 5, 3.4, '#e8b96f')
            + POLY('8,-6 14,-9 13,-3', '#5b97c4')
            + '</g>';
    }
    function teacherFigure() {
        return E(0, 4, 17, 10, 'rgba(21,22,43,.18)')
            + E(0, 0, 15, 11, '#f5efe0')
            + P('M-4 -10 L3 -10 L-2 10 L-9 10Z', '#b0402e')
            + E(11, -11, 6, 3.2, SKIN) + E(11, 11, 6, 3.2, SKIN)
            + C(8, 0, 8, SKIN)
            + P('M8 -8 A8 8 0 0 0 8 8 Z', '#5a4632');
    }
    function gateEnd() {
        return '<g class="gatep" transform="scale(1.4)">'
            + Rect(-28, -26, 11, 52, '#8a5a33', 2) + Rect(17, -26, 11, 52, '#8a5a33', 2)
            + Rect(-32, -35, 64, 11, '#7a4a28', 2)
            + Rect(-17, -21, 34, 8, '#b3a284', 1) + Rect(-17, -11, 34, 8, '#b3a284', 1)
            + C(-22, -24, 7, '#9a8a72') + C(22, -24, 7, '#9a8a72') + C(-22, -24, 3, '#6e6455') + C(22, -24, 3, '#6e6455')
            + '</g>';
    }
    function zoneRing(x, y) { return '<ellipse class="zone" cx="' + r(x) + '" cy="' + r(y) + '" rx="60" ry="46"/>'; }
    function placeLabel(str) { return '<text class="bloc">' + esc(str) + '</text>'; }

    /* ---------- mốc chuyện ---------- */
    function cup(x, y, fill) { return C(x, y, 3.6, fill); }
    var PROPS = {
        house: function () {
            return Rect(13, -27, 8, 16, '#9a938c', 1)
                + Rect(-26, -8, 52, 36, '#efe0bd', 2)
                + POLY('-33,-4 33,-4 0,-28', '#b3613c')
                + P('M-33 -4 L33 -4', 'none', 'style="stroke:#8f4826;stroke-width:3"')
                + Rect(-5, 12, 11, 16, '#8a5a33', 1)
                + C(3, 20, 1.8, '#d9a83a')
                + Rect(11, -1, 10, 10, '#8fc3dd', 1) + Rect(-20, -1, 9, 9, '#f2d98c', 1);
        },
        well: function () {
            return C(0, 0, 20, '#9b8d7a') + C(0, 0, 13, '#4a4238')
                + Rect(-17, -3, 5, 12, '#7a5230', 1) + Rect(12, -3, 5, 12, '#7a5230', 1)
                + Rect(-20, -9, 40, 5, '#8a5a33', 2)
                + P('M-20 -9 L0 -16 L20 -9', 'none', 'style="stroke:#8a5a33;stroke-width:3.5"');
        },
        gate: function () {
            return Rect(-28, -24, 11, 50, '#8a5a33', 2) + Rect(17, -24, 11, 50, '#8a5a33', 2)
                + Rect(-32, -33, 64, 11, '#7a4a28', 2)
                + Rect(-17, -19, 34, 8, '#b3a284', 1) + Rect(-17, -9, 34, 8, '#b3a284', 1)
                + C(-22, -22, 7, '#9a8a72') + C(22, -22, 7, '#9a8a72') + C(-22, -22, 3, '#6e6455') + C(22, -22, 3, '#6e6455');
        },
        manger: function () {
            return Rect(-25, -11, 50, 22, '#8a5a33', 3)
                + Rect(-19, -6, 38, 12, '#d9b45f', 2)
                + E(0, 0, 12, 6, '#c0563a', 'opacity=".85"')
                + P('M-14 -4 L-6 2 M-4 -5 L4 2 M6 -5 L13 1', 'none', 'style="stroke:#b3923c;stroke-width:2.2"');
        },
        star: function () { return C(0, 0, 27, '#ffd76a', 'opacity=".3"') + star4(0, 0, 25, '#ffca3a'); },
        sheep: function () {
            return C(-9, 3, 11, '#f2ede2') + C(7, -3, 12, '#fbf8f1') + C(0, 7, 10, '#f2ede2')
                + C(19, -6, 6.5, '#6b5a4a') + C(16, -11, 3, '#fbf8f1')
                + C(-16, 13, 2.6, INK) + C(2, 13, 2.6, INK) + C(14, 8, 2.6, INK);
        },
        bench: function () {
            return Rect(-27, -11, 54, 22, '#a97c50', 2)
                + P('M-27 -4 L27 -4 M-27 4 L27 4', 'none', 'style="stroke:#8a5a33;stroke-width:2.2"')
                + Rect(-22, 9, 6, 8, '#7a5230', 1) + Rect(16, 9, 6, 8, '#7a5230', 1)
                + C(24, 15, 6, '#c9a06b') + C(24, 15, 3, '#8a5a33') + C(32, 11, 5, '#c9a06b') + C(32, 11, 2.4, '#8a5a33');
        },
        book: function () {
            return '<g transform="rotate(-4)">'
                + Rect(-24, -13, 48, 27, '#9d4a32', 2)
                + P('M0 -6 L-21 -11 L-21 11 L0 16Z', '#f5ecd7') + P('M0 -6 L21 -11 L21 11 L0 16Z', '#fbf6e8')
                + P('M-16 -3 L-5 -1 M-16 3 L-5 5 M5 -1 L16 -3 M5 5 L16 3', 'none', 'style="stroke:#b09a72;stroke-width:2.2"')
                + '</g>';
        },
        field: function () {
            var out = Rect(-30, -19, 60, 38, '#d9b45f', 3), i;
            for (i = 0; i < 4; i++) out += P('M-28 ' + (-12 + i * 8) + ' L28 ' + (-12 + i * 8), 'none', 'style="stroke:#b3923c;stroke-width:2.6"');
            for (i = 0; i < 8; i++) out += C(-22 + (i % 4) * 14, -8 + Math.floor(i / 4) * 16, 1.9, '#f2d98c');
            return out;
        },
        tree: function () { return treeAt(0, 0, 1.3, '#5da24a', '#4c8a3d'); },
        reeds: function () {
            var out = E(0, 14, 28, 8, '#7fb6d9'), i, x;
            for (i = 0; i < 7; i++) { x = -20 + i * 6.5; out += P('M' + x + ' 14 Q' + (x - 2) + ' -6 ' + (x - 6 - (i % 3) * 2) + ' -20', 'none', 'style="stroke:#4c8a3d;stroke-width:3"'); }
            out += C(-8, -12, 2.6, '#7a5230') + C(10, -16, 2.6, '#7a5230');
            return out;
        },
        water: function () {
            return E(0, 0, 27, 16, 'none', 'stroke="#4f8fc0" stroke-width="3"')
                + E(0, 0, 18, 10, 'none', 'stroke="#4f8fc0" stroke-width="2.6"')
                + E(0, 0, 9, 5, 'none', 'stroke="#4f8fc0" stroke-width="2.2"')
                + C(-20, -12, 2.2, '#7fb6d9') + C(18, 11, 2.2, '#7fb6d9') + C(12, -14, 1.8, '#7fb6d9');
        },
        dove: function () {
            return P('M-14 8 L-22 14 M-8 10 L-12 18 M-2 11 L-3 19', 'none', 'style="stroke:#d8d2c2;stroke-width:2.6"')
                + E(0, 2, 15, 9, '#fbfaf5')
                + P('M-7 -2 C-3 -15 10 -17 15 -8 C7 -6 0 -2 -7 -2Z', '#ece7da')
                + C(12, -4, 6, '#fbfaf5')
                + POLY('17,-4 23,-2 17,0', '#e0a83a')
                + E(21, 1, 4, 2.2, '#7fae56');
        },
        dunes: function () {
            return E(0, 4, 31, 16, '#ecd9a0')
                + P('M-24 10 Q-6 -4 14 8', 'none', 'style="stroke:#c9a85e;stroke-width:3"')
                + P('M-14 16 Q4 4 24 12', 'none', 'style="stroke:#c9a85e;stroke-width:2.6"')
                + C(-16, -6, 2, '#c9a85e') + C(8, -10, 1.8, '#c9a85e') + C(18, -2, 1.8, '#c9a85e');
        },
        jar: function () {
            return P('M-18 24 C-24 8 -20 -8 -11 -12 L-9 -19 L9 -19 L11 -12 C20 -8 24 8 18 24 Z', '#c07a4a')
                + Rect(-10, -21, 20, 5, '#8a5a33', 2)
                + P('M-14 -6 A18 18 0 0 0 -17 14', 'none', 'style="stroke:#e8a06a;stroke-width:3"')
                + P('M22 24 C18 12 21 3 27 0 L28 -5 L41 -5 L42 0 C48 3 51 12 47 24 Z', '#b06a3c')
                + Rect(28, -7, 13, 4, '#7a4a28', 1.5);
        },
        table: function () {
            return Rect(-28, -4, 6, 26, '#7a5230', 1) + Rect(22, -4, 6, 26, '#7a5230', 1)
                + Rect(-33, -11, 66, 8, '#a97c50', 2)
                + Rect(-27, -12, 54, 4, '#f0e6cc', 2)
                + Rect(-24, -22, 9, 11, '#c0563a', 1.5) + P('M-24 -18 A4.5 4.5 0 0 0 -24 -12', 'none', 'style="stroke:#c0563a;stroke-width:2.4"')
                + Rect(14, -22, 9, 11, '#3a6ea5', 1.5) + P('M23 -18 A4.5 4.5 0 0 0 23 -12', 'none', 'style="stroke:#3a6ea5;stroke-width:2.4"')
                + P('M-4 -11 C-7 -19 -5 -24 -1 -26 L-1 -30 L5 -30 L5 -26 C9 -24 11 -19 8 -11Z', '#8a5a33')
                + E(12, -14, 8, 4, '#e8b96f');
        },
        hill: function () {
            var cols = ['#c0563a', '#3a6ea5', '#7a4a8a', '#4a7a4a', '#d9a03a'], out = E(0, 3, 33, 21, '#8fbf6a') + E(0, 0, 24, 14, '#a5cc7d'), i;
            for (i = 0; i < 12; i++) out += C(-22 + (i % 4) * 14 + (i % 2) * 3, -9 + Math.floor(i / 4) * 9, 2.6, cols[i % cols.length]);
            return out;
        },
        basket: function () {
            return P('M-20 -4 L20 -4 L15 16 L-15 16Z', '#b07f45')
                + Rect(-22, -8, 44, 6, '#8a5a33', 2)
                + E(-10, -7, 7, 4.2, '#e8b96f') + E(2, -8, 7, 4.2, '#f0cd8a')
                + E(13, -3, 8, 4, '#7fb6d9') + POLY('20,-3 27,-7 26,1', '#5b97c4');
        },
        rock: function () { return rockAt(0, 0, 1.5, 0, 0); },
        key: function () {
            return C(-11, 0, 9, 'none', 'stroke="#d9a83a" stroke-width="5"')
                + Rect(0, -3, 27, 6, '#d9a83a', 2)
                + Rect(18, 3, 5, 9, '#d9a83a', 1) + Rect(25, 3, 5, 12, '#d9a83a', 1);
        },
        signpost: function () {
            return Rect(-3, -14, 6, 36, '#7a5230', 1)
                + Rect(-25, -19, 47, 13, '#a97c50', 2) + POLY('22,-19 32,-12.5 22,-6', '#a97c50')
                + Rect(-19, -2, 38, 11, '#90683e', 2) + POLY('-19,-2 -29,3.5 -19,9', '#90683e');
        },
        mountain: function () {
            return P('M-38 26 L0 -34 L38 26Z', '#8d8578')
                + POLY('-12,-9 0,-34 12,-9 5,-14 0,-7 -5,-14', '#fbfaf5')
                + P('M-6 -26 L-20 -32 M6 -26 L20 -32 M0 -38 L0 -48', 'none', 'style="stroke:#ffca3a;stroke-width:3.5"')
                + P('M-26 16 L-14 16 M14 16 L26 16', 'none', 'style="stroke:#6e675e;stroke-width:3"');
        },
        palm: function () {
            var out = C(0, 0, 5, '#8a5a33'), i, a;
            for (i = 0; i < 7; i++) {
                a = i * Math.PI * 2 / 7 + 0.4;
                out += P('M0 0 Q' + r(Math.cos(a) * 16) + ' ' + r(Math.sin(a) * 16) + ' ' + r(Math.cos(a) * 30) + ' ' + r(Math.sin(a) * 30 + 7), 'none', 'style="stroke:#4c8a3d;stroke-width:4"');
            }
            return out + C(-8, 7, 3, '#e08a3a') + C(8, 9, 3, '#e08a3a') + C(1, 12, 2.6, '#e08a3a');
        },
        tomb: function () {
            return Rect(-27, -20, 54, 42, '#8d8578', 5)
                + Rect(-27, -20, 54, 8, '#7d766c', 4)
                + P('M-10 22 L-10 -4 A10 10 0 0 1 10 -4 L10 22Z', '#2e2a24')
                + C(36, 14, 13, '#9a938c') + C(36, 14, 8, 'none', 'stroke="#7d766c" stroke-width="2.4"')
                + P('M-32 20 L-35 11 M-20 21 L-21 12', 'none', 'style="stroke:#6d8a4a;stroke-width:2.6"');
        },
        fire: function () {
            var out = '', i, a;
            for (i = 0; i < 8; i++) { a = i * Math.PI / 4; out += C(Math.cos(a) * 21, Math.sin(a) * 21, 3.4, '#9a938c'); }
            return out
                + '<g transform="rotate(25)">' + Rect(-17, -3, 34, 6, '#8a5a33', 2) + '</g>'
                + '<g transform="rotate(-25)">' + Rect(-17, -3, 34, 6, '#7a4a28', 2) + '</g>'
                + P('M0 -25 C9 -13 11 -4 7 4 C4 9 -4 9 -7 4 C-11 -4 -9 -13 0 -25Z', '#e07b39')
                + P('M0 -14 C5 -7 6 -2 4 3 C2 6 -2 6 -4 3 C-6 -2 -5 -7 0 -14Z', '#f2b64a')
                + E(22, 14, 8, 4.5, '#e8b96f') + E(26, 21, 7, 4, '#f0cd8a');
        },
        boat: function () {
            return POLY('-32,4 32,4 22,19 -22,19', '#8a5a33')
                + Rect(-24, 6, 48, 8, '#a97c50', 2)
                + P('M0 -20 L0 5 L21 5Z', '#f2ead2', 'opacity=".95"')
                + C(0, 4, 3, '#5e3d22')
                + P('M-26 16 L-36 24', 'none', 'style="stroke:#7a5230;stroke-width:3"');
        },
        loaves: function () {
            return E(-12, 3, 13, 8, '#e8b96f') + E(11, 5, 13, 8, '#e8b96f') + E(0, -8, 12, 7, '#f0cd8a')
                + P('M-15 0 l3 5 M-9 -1 l3 5 M8 2 l3 5 M14 1 l3 5 M-3 -11 l3 5 M3 -11 l3 5', 'none', 'style="stroke:#b3813c;stroke-width:2.4"');
        },
    };
    function beatProp(kind) { return '<g class="prop">' + (PROPS[kind] ? PROPS[kind]() : PROPS.tree()) + '</g>'; }

    var api = { makePath: makePath, posAt: posAt, perpOf: perpOf, scene: scene, boyFigure: boyFigure, teacherFigure: teacherFigure, gateEnd: gateEnd, zoneRing: zoneRing, placeLabel: placeLabel, beatProp: beatProp, bread: bread, fish: fish };
    root.BreadPathArt = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
