/** 8 Chặng Đường Bánh Thánh · bản lưu và điểm. Điểm chỉ từ việc dừng đúng lúc ở các mốc câu chuyện trên đường đi; không có gì ở đây hỏi hay chấm hiểu biết hay đức tin. */
(function (root) {
    'use strict';
    var STAGES = 8, ZONE = 70;
    /** Video mốc bắt đầu của từng chặng (giây): Truyền Tin, Bê-lem, Ba mươi năm, Phép Rửa, Ca-na, Xê-da-rê, Lễ Lá, Ngày thứ nhất. */
    var VIDEO_T = [259, 426, 878, 1131, 1501, 2480, 3024, 4463];
    /** Story markers on each stage's road (text.js holds their pictures and captions): four per stage, in story order. */
    var BEATS = 4;
    /** Walking speed along the path in world units per second, a touch faster each stage. */
    var SPEED = [130, 140, 150, 160, 175, 190, 205, 200];
    var FIRST_X = 430, GAP = 300;
    /** Marker positions as distance along the stage path. */
    function beatsOf(stage) {
        var out = [], i;
        for (i = 0; i < BEATS; i++) out.push({ x: FIRST_X + i * GAP });
        return out;
    }
    function endX(stage) { return FIRST_X + (BEATS - 1) * GAP + 520; }
    function stageMax(stage) { return BEATS * 100; }
    /** Stop right on the spot: 100. At the edge of the ring: 50. Outside: no stop. */
    function pointsFor(dx) {
        dx = Math.abs(dx);
        return dx > ZONE ? 0 : 50 + Math.round(50 * (1 - dx / ZONE));
    }
    /** Index of the story marker whose ring the boy stands in, nearest first; -1 when none is in reach. `st` is 0 ahead, 1 reached, 2 walked past. */
    function beatInZone(stage, st, pos) {
        var bs = beatsOf(stage), best = -1, bd = Infinity, i;
        for (i = 0; i < bs.length; i++) {
            if (st[i] !== 0) continue;
            var d = Math.abs(pos - bs[i].x);
            if (d <= ZONE && d < bd) { bd = d; best = i; }
        }
        return best;
    }
    /** What comes back from a save is checked before use. Version 2 of the road (2D maps, story markers): an older save starts the road over, best scores included. */
    function clean(o) {
        o = o && typeof o === 'object' ? o : {};
        var best = {}, i, n;
        if (o.v === 2) {
            for (i = 0; i < STAGES; i++) { n = o.best && o.best[i]; if (typeof n === 'number' && isFinite(n) && n > 0) best[i] = Math.min(stageMax(i), Math.round(n)); }
        }
        var done = o.v === 2 ? Math.max(0, Math.min(STAGES, Math.floor(Number(o.done) || 0))) : 0, now = null, w = o.now;
        if (o.v === 2 && w && typeof w === 'object' && Number.isInteger(w.s) && w.s >= 0 && w.s <= Math.min(done, STAGES - 1) && Array.isArray(w.st) && w.st.length === BEATS) {
            var st = w.st.map(function (v) { return v === 1 || v === 2 ? v : 0; });
            var reachedCount = st.filter(function (v) { return v === 1; }).length;
            now = {
                s: w.s,
                x: Math.max(0, Math.min(endX(w.s), Math.round(Number(w.x) || 0))),
                st: st,
                sc: Math.max(0, Math.min(reachedCount * 100, Math.round(Number(w.sc) || 0))),
            };
        }
        return { v: 2, done: done, best: best, now: now };
    }
    /** How far: stages of the road finished. */
    function reached(o) { return clean(o).done; }
    function total(o) { var s = clean(o), sum = 0; Object.keys(s.best).forEach(function (k) { sum += s.best[k]; }); return sum; }
    /** The line of "Đang chơi dở". */
    function label(o) { var s = clean(o); return { level: Math.min(STAGES, (s.now ? s.now.s : s.done) + 1), score: total(s), done: !s.now }; }
    var api = { STAGES: STAGES, ZONE: ZONE, VIDEO_T: VIDEO_T, BEATS: BEATS, SPEED: SPEED, beatsOf: beatsOf, endX: endX, stageMax: stageMax, pointsFor: pointsFor, beatInZone: beatInZone, clean: clean, reached: reached, total: total, label: label };
    root.BreadPathCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
