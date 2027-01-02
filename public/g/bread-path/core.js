/** 8 Chặng Đường Bánh Thánh · bản lưu và điểm. Người chơi bấm các mốc chuyện theo đúng thứ tự đường đi; mỗi mốc đúng thứ tự cho 100 điểm. Không có gì ở đây hỏi hay chấm hiểu biết hay đức tin. */
(function (root) {
    'use strict';
    var STAGES = 8;
    /** Video mốc bắt đầu của từng chặng (giây): Truyền Tin, Bê-lem, Ba mươi năm, Phép Rửa, Ca-na, Xê-da-rê, Lễ Lá, Ngày thứ nhất. */
    var VIDEO_T = [259, 426, 878, 1131, 1501, 2480, 3024, 4463];
    /** Story markers on each stage's map (text.js holds their pictures and captions): four per stage, in the order the boy passes them. */
    var BEATS = 4;
    /** Points for reaching one marker in the right order. */
    var MARKER_POINTS = 100;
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
    function stageMax(stage) { return BEATS * MARKER_POINTS; }
    /** The next unreached marker in story order, or -1 when all four are reached and the gate is next. `st` is 0 ahead, 1 reached. */
    function nextOf(st) {
        for (var i = 0; i < st.length; i++) if (st[i] !== 1) return i;
        return -1;
    }
    /** What comes back from a save is checked before use. Version 3 of the road (tap the places in order): an older save starts the road over, best scores included. */
    function clean(o) {
        o = o && typeof o === 'object' ? o : {};
        var best = {}, i, n;
        if (o.v === 3) {
            for (i = 0; i < STAGES; i++) { n = o.best && o.best[i]; if (typeof n === 'number' && isFinite(n) && n > 0) best[i] = Math.min(stageMax(i), Math.round(n)); }
        }
        var done = o.v === 3 ? Math.max(0, Math.min(STAGES, Math.floor(Number(o.done) || 0))) : 0, now = null, w = o.now;
        if (o.v === 3 && w && typeof w === 'object' && Number.isInteger(w.s) && w.s >= 0 && w.s <= Math.min(done, STAGES - 1) && Array.isArray(w.st) && w.st.length === BEATS) {
            var st = w.st.map(function (v) { return v === 1 ? 1 : 0; });
            var reachedCount = st.filter(function (v) { return v === 1; }).length;
            now = {
                s: w.s,
                x: Math.max(0, Math.min(endX(w.s), Math.round(Number(w.x) || 0))),
                st: st,
                sc: Math.max(0, Math.min(reachedCount * MARKER_POINTS, Math.round(Number(w.sc) || 0))),
            };
        }
        return { v: 3, done: done, best: best, now: now };
    }
    /** How far: stages of the road finished. */
    function reached(o) { return clean(o).done; }
    function total(o) { var s = clean(o), sum = 0; Object.keys(s.best).forEach(function (k) { sum += s.best[k]; }); return sum; }
    /** The line of "Đang chơi dở". */
    function label(o) { var s = clean(o); return { level: Math.min(STAGES, (s.now ? s.now.s : s.done) + 1), score: total(s), done: !s.now }; }
    var api = { STAGES: STAGES, VIDEO_T: VIDEO_T, BEATS: BEATS, MARKER_POINTS: MARKER_POINTS, SPEED: SPEED, beatsOf: beatsOf, endX: endX, stageMax: stageMax, nextOf: nextOf, clean: clean, reached: reached, total: total, label: label };
    root.BreadPathCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
