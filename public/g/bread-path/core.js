/** 8 Chặng Đường Bánh Thánh · bản lưu và điểm. Điểm chỉ từ việc dừng đúng chỗ chia bánh và cá; không có gì ở đây hỏi hay chấm hiểu biết. */
(function (root) {
    'use strict';
    var STAGES = 8, ZONE = 70, CAPB = 4, CAPF = 3;
    /** Video mốc bắt đầu của từng chặng (giây): Truyền Tin, Bê-lem, Ba mươi năm, Phép Rửa, Ca-na, Xê-da-rê, Lễ Lá, Ngày thứ nhất. */
    var VIDEO_T = [259, 426, 878, 1131, 1501, 2480, 3024, 4463];
    /** Who waits at each stage, in order: b bread, f fish, x both. The basket holds CAPB loaves and CAPF fish between refills. */
    var PEOPLE = ['bbbb', 'bbfbfb', 'bfbfbf', 'bfbxbfx', 'bfxbbfxbf', 'fbxfbxbf', 'bxfbxfb', 'bfbxfb'];
    /** After how many people the basket refills on this stage (0 = never; the road refills it whole, unexplained). */
    var REFILL_AFTER = [0, 0, 0, 5, 5, 4, 4, 0];
    /** Walking speed in world units per second, a touch faster each stage. */
    var SPEED = [130, 140, 150, 160, 175, 190, 205, 200];
    var FIRST_X = 430, GAP = 300;
    function peopleOf(stage) {
        return PEOPLE[stage].split('').map(function (c, i) {
            return { x: FIRST_X + i * GAP, b: c === 'b' || c === 'x' ? 1 : 0, f: c === 'f' || c === 'x' ? 1 : 0 };
        });
    }
    function refillX(stage) {
        var after = REFILL_AFTER[stage];
        if (!after) return null;
        var ps = peopleOf(stage);
        return Math.round((ps[after - 1].x + ps[after].x) / 2);
    }
    function endX(stage) { var ps = peopleOf(stage); return ps[ps.length - 1].x + 520; }
    function stageMax(stage) { return PEOPLE[stage].length * 100; }
    /** Stop right on the spot: 100. At the edge of the ring: 50. Outside: no serving. */
    function pointsFor(dx) {
        dx = Math.abs(dx);
        return dx > ZONE ? 0 : 50 + Math.round(50 * (1 - dx / ZONE));
    }
    /** Index of the waiting person whose ring the boy stands in, nearest first; -1 when nobody is in reach. `st` is 0 waiting, 1 served, 2 passed by. */
    function personInZone(stage, st, boyX) {
        var ps = peopleOf(stage), best = -1, bd = Infinity, i;
        for (i = 0; i < ps.length; i++) {
            if (st[i] !== 0) continue;
            var d = Math.abs(boyX - ps[i].x);
            if (d <= ZONE && d < bd) { bd = d; best = i; }
        }
        return best;
    }
    /** What comes back from a save is checked before use. */
    function clean(o) {
        o = o && typeof o === 'object' ? o : {};
        var best = {}, i, n;
        for (i = 0; i < STAGES; i++) { n = o.best && o.best[i]; if (typeof n === 'number' && isFinite(n) && n > 0) best[i] = Math.min(stageMax(i), Math.round(n)); }
        var done = Math.max(0, Math.min(STAGES, Math.floor(Number(o.done) || 0))), now = null, w = o.now;
        if (w && typeof w === 'object' && Number.isInteger(w.s) && w.s >= 0 && w.s <= Math.min(done, STAGES - 1) && Array.isArray(w.st) && w.st.length === PEOPLE[w.s].length) {
            var st = w.st.map(function (v) { return v === 1 || v === 2 ? v : 0; });
            var served = st.filter(function (v) { return v === 1; }).length;
            now = {
                s: w.s,
                x: Math.max(0, Math.min(endX(w.s), Math.round(Number(w.x) || 0))),
                st: st,
                sc: Math.max(0, Math.min(served * 100, Math.round(Number(w.sc) || 0))),
                b: Math.max(0, Math.min(CAPB, Math.floor(Number(w.b) || 0))),
                f: Math.max(0, Math.min(CAPF, Math.floor(Number(w.f) || 0))),
            };
        }
        return { v: 1, done: done, best: best, now: now };
    }
    /** How far: stages of the road finished. */
    function reached(o) { return clean(o).done; }
    function total(o) { var s = clean(o), sum = 0; Object.keys(s.best).forEach(function (k) { sum += s.best[k]; }); return sum; }
    /** The line of "Đang chơi dở". */
    function label(o) { var s = clean(o); return { level: Math.min(STAGES, (s.now ? s.now.s : s.done) + 1), score: total(s), done: !s.now }; }
    var api = { STAGES: STAGES, ZONE: ZONE, CAPB: CAPB, CAPF: CAPF, VIDEO_T: VIDEO_T, PEOPLE: PEOPLE, REFILL_AFTER: REFILL_AFTER, SPEED: SPEED, peopleOf: peopleOf, refillX: refillX, endX: endX, stageMax: stageMax, pointsFor: pointsFor, personInZone: personInZone, clean: clean, reached: reached, total: total, label: label };
    root.BreadPathCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
