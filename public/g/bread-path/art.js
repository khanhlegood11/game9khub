/** 8 Chặng Đường Bánh Thánh · hình vẽ. Tự vẽ bằng SVG, cùng phong cách kính màu phẳng với hai game kể chuyện trước. */
(function (root) {
    'use strict';
    var SKIN = '#f0c39c', SKIN2 = '#d9a273', WHITE = '#fffaf0', GROUND = 390;
    var ROBES = ['#c0563a', '#3f7fe8', '#f2a93b', '#8e5bd0', '#2f9e6b', '#3f8f9f', '#c98b4a', '#b0527a'];
    function r(n) { return Math.round(n * 10) / 10; }
    function poly(p) { return 'M' + p.map(function (q) { return r(q[0]) + ' ' + r(q[1]); }).join(' L') + 'Z'; }
    function oval(cx, cy, rx, ry) { rx = r(rx); ry = r(ry || rx); return 'M' + r(cx - rx) + ' ' + r(cy) + ' a' + rx + ' ' + ry + ' 0 1 0 ' + r(2 * rx) + ' 0 a' + rx + ' ' + ry + ' 0 1 0 ' + r(-2 * rx) + ' 0Z'; }
    function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
    function person(x, base, h, robe, skin) {
        var w = h * 0.3;
        return p(poly([[x - w, base], [x - w * 0.62, base - h * 0.66], [x, base - h * 0.8], [x + w * 0.62, base - h * 0.66], [x + w, base]]), robe) + p(oval(x, base - h * 0.94, h * 0.14), skin || SKIN);
    }
    function bread(x, y, s) { return p(oval(x, y, 9 * s, 5.5 * s), '#e8b96f') + '<path d="M' + r(x - 4 * s) + ' ' + r(y - 2.5 * s) + ' l' + r(2 * s) + ' ' + r(4 * s) + ' M' + r(x + 1 * s) + ' ' + r(y - 3 * s) + ' l' + r(2 * s) + ' ' + r(4 * s) + '" fill="none" stroke-width="1.6"/>'; }
    function fish(x, y, s) { var L = 20 * s; return p('M' + r(x - L / 2) + ' ' + r(y) + ' q' + r(L * 0.5) + ' ' + r(-L * 0.42) + ' ' + r(L) + ' 0 q' + r(-L * 0.5) + ' ' + r(L * 0.42) + ' ' + r(-L) + ' 0Z', '#9fc3d6') + p(poly([[x - L / 2 + 2, y], [x - L * 0.82, y - L * 0.24], [x - L * 0.82, y + L * 0.24]]), '#9fc3d6') + p(oval(x + L * 0.26, y - L * 0.04, 1.2 * s), '#15162b', ' stroke="none"'); }
    function basket(x, y, s) { return p(poly([[x - 15 * s, y - 6 * s], [x + 15 * s, y - 6 * s], [x + 11 * s, y + 9 * s], [x - 11 * s, y + 9 * s]]), '#b5763a') + '<path d="M' + r(x - 13 * s) + ' ' + r(y) + ' h' + r(26 * s) + '" fill="none" stroke-width="1.6"/>'; }

    /** Sky wedges from one vanishing point, the house style of the two telling games. */
    function sky(stage, w) {
        var pal = [
            { cols: ['#ffe3b3', '#ffc98a', '#ffb26b', '#ffdca8'], sun: [420, 118, 30], hills: ['#c9a86a', '#9db872'], ground: '#8fae5f', path: '#e3c189' },
            { cols: ['#39457c', '#232c57', '#182040', '#2e3a68'], sun: null, hills: ['#3a4470', '#2c3557'], ground: '#3d4a63', path: '#8a7a5c' },
            { cols: ['#a9defa', '#6fb9f0', '#58a6e6', '#8fd3ff'], sun: [1500, 92, 26], hills: ['#9cc184', '#77ab63'], ground: '#6ab35e', path: '#e8cf9e' },
            { cols: ['#cfeef7', '#9fd8e8', '#7cc7dd', '#b8e6f2'], sun: [900, 84, 24], hills: ['#8fbf8a', '#64996c'], ground: '#79b06a', path: '#e8d9ae' },
            { cols: ['#a9defa', '#6fb9f0', '#58a6e6', '#8fd3ff'], sun: [2100, 88, 26], hills: ['#9cc184', '#77ab63'], ground: '#6ab35e', path: '#e8cf9e' },
            { cols: ['#e8d9b0', '#dfc488', '#d3ab66', '#ecd9a8'], sun: [1200, 80, 28], hills: ['#b09a72', '#97805e'], ground: '#a8a06b', path: '#d9c491' },
            { cols: ['#ffd9a3', '#ffb26b', '#f2935c', '#ffc98a'], sun: [700, 150, 30], hills: ['#c98d5f', '#a8734f'], ground: '#b3905e', path: '#e8cf9e' },
            { cols: ['#f9d8b0', '#eeb98a', '#e2996f', '#f7d3ac'], sun: [2300, 176, 34], hills: ['#7d9b7a', '#5f8261'], ground: '#6f9a5e', path: '#ecd3a0' },
        ][stage];
        var ax = Math.round(w * 0.45), ay = 40;
        var wedges = [[[ax, ay], [w, 320], [0, 320]], [[ax, ay], [0, 320], [0, 0]], [[ax, ay], [0, 0], [w, 0]], [[ax, ay], [w, 0], [w, 320]]];
        var out = wedges.map(function (t, i) { return p(poly(t), pal.cols[i]); }).join('');
        if (pal.sun) out += p(oval(pal.sun[0], pal.sun[1], pal.sun[2]), '#ffd12e');
        if (stage === 1) {
            var stars = '';
            for (var i = 0; i < 26; i++) stars += p(oval(60 + (i * 173) % Math.max(200, w - 120), 26 + (i * 47) % 110, 3), '#ffffff', ' stroke="none"');
            out += stars + p(poly([[760, 70], [748, 44], [754, 40], [766, 62], [782, 40], [788, 44], [776, 70], [792, 78], [770, 80], [768, 106], [758, 82], [734, 80]]), '#ffd12e');
        }
        if (stage === 3) out += p(oval(960, 96, 10, 7), '#ffffff') + p(poly([[966, 96], [984, 84], [986, 94], [974, 102]]), '#ffffff') + p(poly([[954, 92], [946, 80], [958, 86]]), '#ffffff');
        out += p('M0 236 Q' + (w * 0.3) + ' 196 ' + (w * 0.62) + ' 232 T' + w + ' 224 V300 H0Z', pal.hills[0]);
        out += p('M0 282 Q' + (w * 0.4) + ' 246 ' + (w * 0.7) + ' 278 T' + w + ' 270 V330 H0Z', pal.hills[1]);
        if (stage === 3) out += p('M0 300 Q' + (w * 0.25) + ' 286 ' + (w * 0.5) + ' 300 Q' + (w * 0.75) + ' 314 ' + w + ' 300 V338 H0Z', '#5fa8d3');
        if (stage === 4) out += p('M' + (w - 620) + ' 268 Q' + (w - 320) + ' 252 ' + w + ' 266 V322 H' + (w - 620) + 'Z', '#7db8dd');
        out += p('M0 318 Q' + (w * 0.33) + ' 300 ' + (w * 0.66) + ' 316 T' + w + ' 310 V450 H0Z', pal.ground);
        out += p('M0 352 Q' + (w * 0.3) + ' 338 ' + (w * 0.6) + ' 350 T' + w + ' 344 V414 Q' + (w * 0.6) + ' 402 0 412Z', pal.path);
        return out;
    }
    function house(x, base, s, wall, roof) {
        return p(poly([[x - 34 * s, base], [x + 34 * s, base], [x + 34 * s, base - 34 * s], [x - 34 * s, base - 34 * s]]), wall)
            + p(poly([[x - 42 * s, base - 34 * s], [x, base - 58 * s], [x + 42 * s, base - 34 * s]]), roof)
            + p(poly([[x - 7 * s, base], [x + 7 * s, base], [x + 7 * s, base - 18 * s], [x - 7 * s, base - 18 * s]]), '#7a4a26');
    }
    function tree(x, base, s) {
        return p(poly([[x - 4 * s, base], [x + 4 * s, base], [x + 3 * s, base - 26 * s], [x - 3 * s, base - 26 * s]]), '#7a4a26')
            + p(oval(x, base - 44 * s, 24 * s, 20 * s), '#4d8f4f') + p(oval(x - 16 * s, base - 34 * s, 15 * s), '#5da35c') + p(oval(x + 16 * s, base - 34 * s, 15 * s), '#3f7f46');
    }
    function palm(x, base, s) {
        var top = [x, base - 74 * s];
        return p('M' + r(x - 5 * s) + ' ' + r(base) + ' Q' + r(x + 2 * s) + ' ' + r(base - 40 * s) + ' ' + r(top[0]) + ' ' + r(top[1]) + ' L' + r(top[0] + 8 * s) + ' ' + r(top[1] + 2 * s) + ' Q' + r(x + 9 * s) + ' ' + r(base - 38 * s) + ' ' + r(x + 12 * s) + ' ' + r(base) + 'Z', '#8a5a33')
            + p('M' + r(top[0]) + ' ' + r(top[1]) + ' Q' + r(top[0] - 30 * s) + ' ' + r(top[1] - 14 * s) + ' ' + r(top[0] - 38 * s) + ' ' + r(top[1] + 2 * s) + ' L' + r(top[0] - 26 * s) + ' ' + r(top[1] + 6 * s) + ' Q' + r(top[0] - 12 * s) + ' ' + r(top[1] - 2 * s) + ' ' + r(top[0]) + ' ' + r(top[1]) + 'Z', '#3f8f4f')
            + p('M' + r(top[0]) + ' ' + r(top[1]) + ' Q' + r(top[0] + 30 * s) + ' ' + r(top[1] - 14 * s) + ' ' + r(top[0] + 38 * s) + ' ' + r(top[1] + 2 * s) + ' L' + r(top[0] + 26 * s) + ' ' + r(top[1] + 6 * s) + ' Q' + r(top[0] + 12 * s) + ' ' + r(top[1] - 2 * s) + ' ' + r(top[0]) + ' ' + r(top[1]) + 'Z', '#4d9e5c');
    }
    function jar(x, base, s) { return p('M' + r(x - 9 * s) + ' ' + r(base - 26 * s) + ' Q' + r(x - 13 * s) + ' ' + r(base - 8 * s) + ' ' + r(x - 8 * s) + ' ' + r(base) + ' h' + r(16 * s) + ' Q' + r(x + 13 * s) + ' ' + r(base - 8 * s) + ' ' + r(x + 9 * s) + ' ' + r(base - 26 * s) + 'Z', '#9c6b4a') + '<path d="M' + r(x - 10 * s) + ' ' + r(base - 26 * s) + ' h' + r(20 * s) + '" fill="none" stroke-width="' + r(3 * s) + '"/>'; }
    function boat(x, y, s) { return p(poly([[x - 34 * s, y], [x + 34 * s, y], [x + 24 * s, y + 13 * s], [x - 24 * s, y + 13 * s]]), '#8a5a33') + p(poly([[x + 2 * s, y], [x + 2 * s, y - 30 * s], [x + 20 * s, y]]), '#fff4e0'); }
    function reeds(x, base, s) {
        var out = '';
        for (var i = -1; i <= 1; i++) out += '<path d="M' + r(x + i * 9 * s) + ' ' + r(base) + ' Q' + r(x + i * 12 * s) + ' ' + r(base - 22 * s) + ' ' + r(x + i * 15 * s) + ' ' + r(base - 34 * s) + '" fill="none" stroke-width="' + r(3 * s) + '"/>';
        return out;
    }
    function stable(x, base, s) {
        return p(poly([[x - 40 * s, base - 10 * s], [x + 40 * s, base - 10 * s], [x + 30 * s, base - 44 * s], [x - 30 * s, base - 44 * s]]), '#6e4a2f')
            + p(poly([[x - 48 * s, base - 44 * s], [x, base - 64 * s], [x + 48 * s, base - 44 * s], [x + 40 * s, base - 52 * s], [x, base - 68 * s], [x - 40 * s, base - 52 * s]]), '#9c6b4a')
            + p(oval(x, base - 22 * s, 15 * s, 7 * s), '#ffd76a');
    }
    function workshop(x, base, s) {
        return p(poly([[x - 36 * s, base], [x + 36 * s, base], [x + 36 * s, base - 10 * s], [x - 36 * s, base - 10 * s]]), '#8a5a33')
            + p(poly([[x - 20 * s, base - 10 * s], [x + 4 * s, base - 10 * s], [x + 4 * s, base - 22 * s], [x - 20 * s, base - 22 * s]]), '#c98b4a')
            + '<path d="M' + r(x + 10 * s) + ' ' + r(base - 30 * s) + ' l' + r(16 * s) + ' ' + r(8 * s) + ' M' + r(x + 16 * s) + ' ' + r(base - 36 * s) + ' l' + r(14 * s) + ' ' + r(8 * s) + '" fill="none" stroke-width="' + r(3 * s) + '"/>';
    }
    function gate(x, base, s) {
        return p(poly([[x - 52 * s, base], [x - 16 * s, base], [x - 16 * s, base - 66 * s], [x - 52 * s, base - 66 * s]]), '#b3905e')
            + p(poly([[x + 16 * s, base], [x + 52 * s, base], [x + 52 * s, base - 66 * s], [x + 16 * s, base - 66 * s]]), '#b3905e')
            + p(poly([[x - 58 * s, base - 66 * s], [x - 10 * s, base - 66 * s], [x - 10 * s, base - 78 * s], [x - 58 * s, base - 78 * s]]), '#97805e')
            + p(poly([[x + 10 * s, base - 66 * s], [x + 58 * s, base - 66 * s], [x + 58 * s, base - 78 * s], [x + 10 * s, base - 78 * s]]), '#97805e')
            + p('M' + r(x - 16 * s) + ' ' + r(base) + ' a' + r(16 * s) + ' ' + r(16 * s) + ' 0 0 1 ' + r(32 * s) + ' 0Z', '#f2a93b', ' stroke="none"');
    }
    function tomb(x, base, s) {
        return p(poly([[x - 44 * s, base], [x + 30 * s, base], [x + 30 * s, base - 40 * s], [x - 44 * s, base - 40 * s]]), '#8d929e')
            + p('M' + r(x - 30 * s) + ' ' + r(base) + ' a' + r(13 * s) + ' ' + r(13 * s) + ' 0 0 1 ' + r(26 * s) + ' 0Z', '#23202b', ' stroke="none"')
            + p(oval(x + 46 * s, base - 12 * s, 15 * s, 13 * s), '#a7adb8');
    }
    function well(x, base, s) {
        return p(poly([[x - 18 * s, base - 34 * s], [x - 14 * s, base - 34 * s], [x - 14 * s, base], [x - 18 * s, base]]), '#8a5a33')
            + p(poly([[x + 14 * s, base - 34 * s], [x + 18 * s, base - 34 * s], [x + 18 * s, base], [x + 14 * s, base]]), '#8a5a33')
            + p(poly([[x - 16 * s, base], [x + 16 * s, base], [x + 13 * s, base - 16 * s], [x - 13 * s, base - 16 * s]]), '#9b8d7a')
            + '<path d="M' + r(x - 20 * s) + ' ' + r(base - 34 * s) + ' h' + r(40 * s) + '" fill="none" stroke-width="' + r(4 * s) + '"/>';
    }
    /** The teacher waiting at the end of the road, arms raised the way the hill scene draws him. */
    function teacher(x, base) {
        return p(poly([[x - 15, base - 44], [x - 34, base - 68], [x - 28, base - 72], [x - 10, base - 54]]), WHITE)
            + p(poly([[x + 15, base - 44], [x + 34, base - 68], [x + 28, base - 72], [x + 10, base - 54]]), WHITE)
            + person(x, base, 78, WHITE) + p(poly([[x - 8, base - 58], [x - 3, base - 54], [x + 13, base - 30], [x + 15, base - 24]]), '#c0392b');
    }
    function props(stage, w) {
        var y = 322, out = '';
        if (stage === 0) out = house(220, y, 1, '#d9b98a', '#a85f3a') + well(520, y + 6, 1) + house(w - 420, y, 0.9, '#cda878', '#97522f') + tree(w - 180, y + 8, 1);
        else if (stage === 1) out = house(180, y, 0.8, '#5a5f83', '#3f3650') + stable(w - 430, y + 4, 1.1) + house(w - 170, y, 0.7, '#4c5276', '#38304a');
        else if (stage === 2) out = house(240, y, 1, '#d9b98a', '#a85f3a') + workshop(620, y + 8, 1.1) + tree(1020, y + 6, 1.1) + house(w - 380, y, 0.9, '#cda878', '#97522f');
        else if (stage === 3) out = reeds(300, 330, 1) + reeds(900, 332, 1.2) + reeds(w - 500, 330, 1) + tree(w - 220, y + 4, 1);
        else if (stage === 4) out = house(220, y, 1, '#dfc49c', '#a85f3a') + jar(560, y + 10, 1.2) + jar(610, y + 10, 1) + jar(660, y + 10, 1.1) + boat(w - 430, 292, 1.1) + tree(w - 180, y + 6, 1);
        else if (stage === 5) out = p(poly([[120, 322], [340, 322], [290, 236], [170, 236]]), '#97805e') + p(poly([[w - 420, 322], [w - 170, 322], [w - 230, 244], [w - 360, 244]]), '#8a7452') + tree(w - 120, y + 8, 0.9);
        else if (stage === 6) out = gate(w - 330, y + 2, 1.15) + palm(180, y + 8, 1) + palm(560, y + 6, 0.85) + palm(w - 640, y + 8, 0.9) + house(900, y, 0.8, '#d9b98a', '#97522f');
        else out = tomb(520, y + 4, 1.1) + tree(980, y + 8, 1) + boat(w - 360, 300, 1) + p(oval(w - 700, y + 2, 16, 6), '#6e4a2f') + p(poly([[w - 706, y - 8], [w - 694, y - 8], [w - 700, y - 24]]), '#f2935c');
        return out;
    }
    /** The whole backdrop of one stage, worldW units wide, plus the goal gate and the teacher at its end. */
    function scene(stage, worldW) {
        return sky(stage, worldW) + props(stage, worldW)
            + p(poly([[worldW - 150, GROUND], [worldW - 104, GROUND], [worldW - 104, GROUND - 96], [worldW - 150, GROUND - 96]]), '#8a5a33')
            + p(poly([[worldW - 56, GROUND], [worldW - 10, GROUND], [worldW - 10, GROUND - 96], [worldW - 56, GROUND - 96]]), '#8a5a33')
            + p(poly([[worldW - 158, GROUND - 96], [worldW - 2, GROUND - 96], [worldW - 2, GROUND - 110], [worldW - 158, GROUND - 110]]), '#a8743f')
            + teacher(worldW - 80, GROUND);
    }
    function personFigure(x, i, kid) {
        var h = kid ? 52 : 66;
        return person(x, GROUND, h, ROBES[i % ROBES.length], i % 2 ? SKIN2 : SKIN);
    }
    function bubble(x, code) {
        var bw = code === 'x' ? 66 : 40, y = GROUND - 112;
        var out = '<g class="ask"><rect x="' + r(x - bw / 2) + '" y="' + y + '" width="' + bw + '" height="30" rx="15"/>';
        if (code === 'b' || code === 'x') out += bread(x - (code === 'x' ? 14 : 0), y + 15, 1.2);
        if (code === 'f' || code === 'x') out += fish(x + (code === 'x' ? 15 : 0), y + 15, 1.1);
        return out + '</g>';
    }
    function zoneRing(x) { return p(oval(x, GROUND + 2, 74, 13), 'none', ' class="zone"'); }
    function refillProp(x) {
        return '<g class="refillp">' + p(poly([[x - 13, GROUND], [x + 13, GROUND], [x + 11, GROUND - 14], [x - 11, GROUND - 14]]), '#a8743f')
            + bread(x - 8, GROUND - 20, 0.9) + bread(x + 7, GROUND - 21, 0.9) + fish(x + 1, GROUND - 27, 0.8) + '</g>';
    }
    /** The boy with his basket; `phase` swaps his legs so the walk reads. */
    function boyFigure(phase, nb, nf) {
        var legA = phase ? 'M-4 ' + GROUND + ' l6 -16 M7 ' + GROUND + ' l-3 -15' : 'M-6 ' + GROUND + ' l8 -14 M8 ' + GROUND + ' l-6 -16';
        var out = '<path d="' + legA + '" fill="none" stroke-width="4"/>'
            + person(0, GROUND - 10, 54, '#c98b4a')
            + '<g class="bbasket">' + basket(17, GROUND - 34, 0.95);
        var i;
        for (i = 0; i < Math.min(nf, 1); i++) out += fish(16, GROUND - 52, 0.6);
        for (i = 0; i < Math.min(nb, 3); i++) out += bread(4 + i * 8, GROUND - 44 - (i % 2) * 2, 0.66);
        return out + '</g>';
    }
    root.BreadPathArt = { scene: scene, personFigure: personFigure, bubble: bubble, zoneRing: zoneRing, refillProp: refillProp, boyFigure: boyFigure, teacher: teacher, bread: bread, fish: fish, basket: basket, person: person, oval: oval, poly: poly, p: p, GROUND: GROUND };
    if (typeof module !== 'undefined' && module.exports) module.exports = root.BreadPathArt;
})(typeof window !== 'undefined' ? window : globalThis);
