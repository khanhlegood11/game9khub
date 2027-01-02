/** 8 Chặng Đường Bánh Thánh · màn hình và lượt chơi trên bản đồ 2D từng chặng. Bản lưu và điểm ở core.js, bản đồ và hình ở art.js, lời kể ở text.js. */
(function () {
    'use strict';
    var C = window.BreadPathCore, A = window.BreadPathArt, TEXT = window.BREAD_PATH_TEXT, T = window.T;
    var VI = document.documentElement.lang === 'vi', L = VI ? 0 : 1;
    var $ = function (id) { return document.getElementById(id); };
    var stageEl = $('stage'), tip = $('tip'), card = $('card'), fx = $('fx'), fedBox = $('fed'), dots = $('dots');
    var VIEW_W = 640, VIEW_H = 450;
    var kept = C.clean(null), svg = null, boyG = null, beatEls = [], path = null, beatPts = [];
    var stage = 0, beats = [], states = [], boyPos = 40, score = 0, doneCount = 0;
    var inRound = false, raf = null, lastT = 0, phase = 0, walkingTo = -1, lastHintAt = 0, gateEl = null;

    /* ---------- âm thanh ---------- */
    var audio = null, muted = false;
    try { muted = localStorage.getItem('path-muted') === '1'; } catch (e) { /* không lưu được thì thôi */ }
    function tone(freqs, type, gap) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            if (audio.state === 'suspended') audio.resume();
            freqs.forEach(function (f, i) {
                var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * (gap || 0.08);
                o.type = type || 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
                o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.27);
            });
        } catch (e) { /* máy không phát được */ }
    }
    function paintSound() { $('sound').textContent = muted ? '🔇' : '🔊'; $('sound').setAttribute('aria-label', T('Âm thanh', 'Sound')); $('sound').setAttribute('aria-pressed', String(!muted)); }
    $('sound').onclick = function () { muted = !muted; try { localStorage.setItem('path-muted', muted ? '1' : '0'); } catch (e) { /* bỏ qua */ } paintSound(); };

    /* ---------- video các chặng ngay trong game (chủ dự án 2/1/2027): khung ngoài chỉ tải sau khi bấm,
       mở ngay tại chỗ không hộp phủ. Học theo Ô Cửa Kính (chủ dự án 2/1/2027 tối): video phát liên tục,
       qua chặng mới hay hiện thẻ kể đều không dừng; chỉ dừng khi bấm Đóng hoặc về trang đầu */
    var VID = 'fMBshA8CVyc', vPlaying = false, vStage = -1;
    function vFacade() {
        $('vMount').innerHTML = '<button type="button" id="vFacade" aria-label="' + T('Xem video', 'Watch the video') + '"><span class="disc">▶</span></button>';
        $('vFacade').onclick = function () { vLoad(stage); };
    }
    function renderChips() {
        var box = $('vChips');
        box.textContent = '';
        TEXT.name.forEach(function (nm, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.textContent = (i + 1) + ' · ' + nm[L];
            b.setAttribute('aria-label', T('Xem đoạn ', 'Watch segment ') + nm[L]);
            b.onclick = function () { vLoad(i); };
            box.appendChild(b);
        });
    }
    function paintChips() {
        var btns = $('vChips').children;
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('playing', vPlaying && vStage === i);
            btns[i].classList.toggle('now', i === stage);
        }
    }
    function vLoad(s) {
        if (vPlaying && vStage === s) return;
        vPlaying = true; vStage = s;
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + VID + '?autoplay=1&playsinline=1&rel=0&start=' + C.VIDEO_T[s];
        f.title = T('Video chặng ', 'Stage video ') + TEXT.name[s][L];
        f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
        f.allowFullscreen = true;
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        var m = $('vMount'); m.textContent = ''; m.appendChild(f);
        $('vClose').hidden = false;
        paintChips();
    }
    function vStop() {
        vPlaying = false; vStage = -1;
        $('vClose').hidden = true;
        if (inRound) vFacade(); else $('vMount').textContent = '';
        paintChips();
    }
    $('vClose').onclick = vStop;

    /* ---------- bản đồ một chặng ---------- */
    function say(text) { tip.textContent = text; }
    function centre(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function burst(x, y, count) {
        for (var i = 0; i < count; i++) {
            var p = document.createElement('i'), a = Math.PI * 2 * i / count, d = 30 + Math.random() * 50;
            p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:hsl(' + (35 + Math.floor(Math.random() * 30)) + ',100%,' + (60 + Math.floor(Math.random() * 25)) + '%);--x:' + Math.round(Math.cos(a) * d) + 'px;--y:' + Math.round(Math.sin(a) * d) + 'px';
            fx.appendChild(p); setTimeout(p.remove.bind(p), 850);
        }
    }
    function rise(x, y, text) { var b = document.createElement('b'); b.textContent = text; b.style.left = x + 'px'; b.style.top = y + 'px'; fx.appendChild(b); setTimeout(b.remove.bind(b), 950); }
    function buildStage(s) {
        path = A.makePath(s, C.endX(s));
        beatPts = beats.map(function (b, i) {
            var p = A.posAt(path, b.x), pe = A.perpOf(p.ang), side = (i % 2 ? 1 : -1) * 66;
            return { x: p.x + pe.x * side, y: p.y + pe.y * side };
        });
        var tPt = A.posAt(path, C.endX(s) - 46), tPe = A.perpOf(tPt.ang), ePt = A.posAt(path, C.endX(s) - 8);
        svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 ' + VIEW_W + ' ' + VIEW_H);
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', TEXT.name[s][L]);
        var html = A.scene(s, path, TEXT.short[s][L]);
        html += beats.map(function (b, i) {
            var bt = TEXT.beats[s][i];
            return '<g class="beat wait" data-i="' + i + '" transform="translate(' + Math.round(beatPts[i].x) + ' ' + Math.round(beatPts[i].y) + ')">'
                + A.zoneRing(0, 0)
                + '<g transform="scale(1.18)">' + A.beatProp(bt[0]) + '</g>'
                + '<text class="bcheck" y="-42">✓</text>'
                + '<g transform="translate(0 50)">' + A.placeLabel(bt[L === 0 ? 1 : 2]) + '</g>'
                + '</g>';
        }).join('');
        html += '<g transform="translate(' + Math.round(tPt.x - tPe.x * 64) + ' ' + Math.round(tPt.y - tPe.y * 64) + ') rotate(' + Math.round(tPt.ang + 180) + ')">' + A.teacherFigure() + '</g>';
        html += '<g class="gate" transform="translate(' + Math.round(ePt.x) + ' ' + Math.round(ePt.y) + ') rotate(' + Math.round(ePt.ang) + ')">' + A.gateEnd() + '</g>';
        html += '<g id="boyG">' + A.boyFigure(0) + '</g>';
        svg.innerHTML = html;
        stageEl.textContent = '';
        stageEl.appendChild(svg);
        boyG = svg.querySelector('#boyG');
        beatEls = Array.prototype.slice.call(svg.querySelectorAll('.beat'));
        gateEl = svg.querySelector('.gate');
        applyStates();
        paintBoy(true);
    }
    function applyStates() {
        var ni = C.nextOf(states);
        states.forEach(function (st, i) {
            var el = beatEls[i];
            if (!el) return;
            el.classList.toggle('wait', st === 0);
            el.classList.toggle('served', st === 1);
            el.classList.toggle('next', i === ni);
        });
        if (gateEl) gateEl.classList.toggle('next', ni === -1);
    }
    function paintBoy(force) {
        if (!path) return;
        var pt = A.posAt(path, boyPos), pe = A.perpOf(pt.ang), bob = Math.sin(boyPos / 23) * 2.2;
        var bx = pt.x + pe.x * bob, by = pt.y + pe.y * bob;
        var ph = Math.floor(boyPos / 46) % 2;
        if (boyG) {
            boyG.setAttribute('transform', 'translate(' + Math.round(bx) + ' ' + Math.round(by) + ') rotate(' + Math.round(pt.ang) + ') scale(1.35)');
            if (force || ph !== phase) boyG.innerHTML = A.boyFigure(ph);
        }
        phase = ph;
        if (svg) {
            var camX = Math.max(0, Math.min(Math.max(0, path.worldW - VIEW_W), bx - 320));
            var camY = Math.max(0, Math.min(Math.max(0, path.worldH - VIEW_H), by - 225));
            svg.setAttribute('viewBox', Math.round(camX) + ' ' + Math.round(camY) + ' ' + VIEW_W + ' ' + VIEW_H);
        }
    }
    function paintFed() {
        fedBox.textContent = T('Chặng ', 'Stage ') + (stage + 1) + ': ' + doneCount + '/' + beats.length + T(' nơi đã tới', ' places visited');
        fedBox.classList.remove('bump'); void fedBox.offsetWidth; fedBox.classList.add('bump');
    }
    function paintDots() {
        dots.textContent = '';
        for (var n = 0; n < C.STAGES; n++) { var li = document.createElement('li'); li.className = n === stage && inRound ? 'here' : n < kept.done ? 'on' : ''; dots.appendChild(li); }
    }
    function save(withNow) {
        if (withNow) kept.now = { s: stage, x: Math.round(boyPos), st: states.slice(), sc: score };
        var o = {}; o.progress = kept.done;
        window.G9K.save(kept, o);
    }

    /* ---------- một chặng đường: bấm các nơi theo đúng thứ tự đường đi (chủ dự án 2/1/2027 tối) ---------- */
    function hint() {
        var now = performance.now();
        if (now - lastHintAt > 1200) { say(TEXT.approach[L]); lastHintAt = now; }
    }
    function shake(el) {
        if (!el) return;
        el.classList.add('nope');
        setTimeout(function () { el.classList.remove('nope'); }, 450);
    }
    function tapBeat(i) {
        if (!inRound || !card.hidden || walkingTo >= 0) return;
        if (i === C.nextOf(states)) {
            walkingTo = i;
            say('');
        } else {
            shake(beatEls[i]);
            tone([330], 'sine', 0.1);
            hint();
        }
    }
    function tapGate() {
        if (!inRound || !card.hidden || walkingTo >= 0) return;
        if (C.nextOf(states) === -1) {
            walkingTo = C.BEATS;
            say('');
        } else {
            shake(gateEl);
            hint();
        }
    }
    function arriveMarker(i) {
        states[i] = 1; score += C.MARKER_POINTS; doneCount++;
        walkingTo = -1;
        applyStates(); paintFed();
        tone([640, 820]);
        if (beatEls[i]) {
            var c = centre(beatEls[i].querySelector('.prop') || beatEls[i]);
            burst(c.x, c.y, 9); rise(c.x, c.y - 26, '+' + C.MARKER_POINTS);
        }
        save(true);
        say(TEXT.beats[stage][i][L === 0 ? 3 : 4]);
    }
    function step(dtMs) {
        if (walkingTo < 0) return;
        var target = walkingTo === C.BEATS ? C.endX(stage) - 8 : beats[walkingTo].x;
        boyPos += C.SPEED[stage] * dtMs / 1000;
        if (boyPos >= target) {
            boyPos = target;
            paintBoy(true);
            if (walkingTo === C.BEATS) { walkingTo = -1; finishStage(); }
            else arriveMarker(walkingTo);
            return;
        }
        paintBoy(false);
    }
    function tick(ts) {
        if (!inRound) return;
        var dt = Math.min(50, ts - (lastT || ts));
        lastT = ts;
        if (!document.hidden && dt > 0) step(dt);
        raf = requestAnimationFrame(tick);
    }
    function startStage(s, resume) {
        stage = s;
        beats = C.beatsOf(s);
        states = resume ? resume.st.slice() : beats.map(function () { return 0; });
        boyPos = resume ? resume.x : 40;
        score = resume ? resume.sc : 0;
        doneCount = states.filter(function (v) { return v === 1; }).length;
        walkingTo = -1; phase = 0;
        buildStage(s);
        card.hidden = true;
        $('homebar').hidden = true;
        $('vChips').hidden = true;
        fedBox.hidden = false; dots.hidden = false; $('back').hidden = false;
        $('vTitle').textContent = T('Nghe kể: ', 'Hear: ') + TEXT.name[s][L];
        if (!vPlaying) vFacade();
        paintChips();
        paintDots(); paintFed();
        say(resume ? T('Đi tiếp nào.', 'Walk on.') : TEXT.approach[L]);
        inRound = true;
        if (raf) cancelAnimationFrame(raf);
        lastT = 0;
        raf = requestAnimationFrame(tick);
        window.G9K.roundStart();
    }
    function finishStage() {
        inRound = false;
        if (raf) cancelAnimationFrame(raf);
        kept.best[stage] = Math.max(kept.best[stage] || 0, score);
        kept.done = Math.max(kept.done, stage + 1);
        kept.now = null;
        save();
        window.G9K.roundEnd(score, { stats: { stage: stage + 1, served: doneCount } });
        tone([523, 659, 784, 1047], 'sine', 0.12);
        var last = stage === C.STAGES - 1;
        show(T('Chặng ' + (stage + 1) + ' xong', 'Stage ' + (stage + 1) + ' done'), last ? TEXT.end[L] : TEXT.tell[stage][L],
            T('Điểm', 'Score') + ': ' + window.num(score) + ' · ' + doneCount + '/' + beats.length + T(' nơi đã tới', ' places visited'),
            last ? T('Xong', 'Done') : T('Chặng tiếp theo', 'Next stage'),
            function () { if (last) home(); else startStage(stage + 1); });
    }

    /* ---------- thẻ lời kể ---------- */
    function show(head, story, points, button, then, from) {
        card.hidden = false;
        $('from').textContent = from || T('Theo sách Tin Mừng', 'As the Gospels tell');
        $('head').textContent = head; $('story').textContent = story; $('points').textContent = points; $('points').hidden = !points;
        $('go').textContent = button; $('go').onclick = then; $('restart').hidden = true;
        say('');
    }
    function paintMap() {
        var map = $('map');
        map.textContent = '';
        var current = kept.now ? kept.now.s : kept.done;
        for (var i = 0; i < C.STAGES; i++) {
            var li = document.createElement('li');
            var b = document.createElement('button');
            var unlocked = i <= current && (i < kept.done || kept.now);
            b.type = 'button';
            b.className = 'stop' + (i < kept.done ? ' done' : '') + (i === current && kept.done < C.STAGES ? ' here' : '') + (unlocked ? '' : ' locked');
            b.textContent = i < kept.done ? '✓' : String(i + 1);
            b.title = TEXT.name[i][L];
            b.setAttribute('aria-label', TEXT.name[i][L]);
            b.disabled = !unlocked;
            (function (n) { b.onclick = function () { startStage(n, kept.now && kept.now.s === n ? kept.now : null); }; })(i);
            li.appendChild(b);
            map.appendChild(li);
        }
    }
    function home() {
        inRound = false;
        if (raf) cancelAnimationFrame(raf);
        stage = Math.min(kept.now ? kept.now.s : kept.done, C.STAGES - 1);
        beats = C.beatsOf(stage);
        states = beats.map(function () { return 0; });
        boyPos = 40; score = 0; doneCount = 0;
        buildStage(stage);
        $('homebar').hidden = false;
        $('vChips').hidden = false;
        fedBox.hidden = true; dots.hidden = true; $('back').hidden = true;
        $('vTitle').textContent = T('Nghe kể tám chặng đường', 'Hear the eight stages told');
        vStop();
        paintMap();
        var all = kept.done >= C.STAGES && !kept.now;
        show(T('8 Chặng Đường Bánh Thánh', '8 Stages of the Holy Bread Road'), TEXT.intro[L],
            all ? T('Bạn đã đi hết tám chặng. Tổng điểm: ', 'You walked all eight stages. Total score: ') + window.num(C.total(kept)) : kept.done || kept.now ? T('Chặng ', 'Stage ') + (stage + 1) + ' / ' + C.STAGES : '',
            kept.now ? T('Đi tiếp', 'Continue') : all ? T('Đi lại từ đầu', 'Walk again') : kept.done ? T('Chặng ' + (stage + 1) + ': ' + TEXT.name[stage][L], 'Stage ' + (stage + 1) + ': ' + TEXT.name[stage][L]) : T('Bắt đầu', 'Start'),
            function () { if (kept.now) startStage(kept.now.s, kept.now); else startStage(all ? 0 : stage); });
        $('restart').hidden = !kept.done && !kept.now;
        $('restart').textContent = T('Đi lại từ đầu', 'Start over');
    }
    $('back').setAttribute('aria-label', T('Về màn đầu', 'Back to the start'));
    $('back').onclick = function () {
        if (inRound) { inRound = false; if (raf) cancelAnimationFrame(raf); save(true); window.G9K.roundEnd(); }
        home();
    };
    $('restart').onclick = function () {
        $('askText').textContent = T('Đi lại từ đầu? Các chặng đã xong sẽ về không. Điểm cao nhất của bạn vẫn giữ.', 'Start over? Finished stages go back to zero. Your best scores stay.');
        $('askNo').textContent = T('Không', 'No'); $('askYes').textContent = T('Có, đi lại', 'Yes, start over');
        $('ask').hidden = false; $('askNo').focus();
    };
    $('askNo').onclick = function () { $('ask').hidden = true; };
    $('askYes').onclick = function () { $('ask').hidden = true; kept = C.clean({ v: 3, best: kept.best }); var o = {}; o.progress = kept.done; window.G9K.save(kept, o); home(); };
    stageEl.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        if (walkingTo >= 0) return;
        var b = e.target.closest('.beat');
        if (b) { tapBeat(Number(b.getAttribute('data-i'))); return; }
        if (e.target.closest('.gate')) { tapGate(); return; }
        if (inRound && card.hidden) hint();
    });
    document.addEventListener('keydown', function (e) {
        if (e.code !== 'Space' || !inRound || !card.hidden) return;
        e.preventDefault();
        var ni = C.nextOf(states);
        if (ni >= 0) tapBeat(ni); else tapGate();
    });

    document.title = T('8 Chặng Đường Bánh Thánh', '8 Stages of the Holy Bread Road');
    paintSound();
    $('vClose').textContent = T('Đóng', 'Close');
    renderChips();
    window.G9K.load({ progress: C.reached, show: C.label, round: ['now'] }).then(function (o) { kept = C.clean(o); home(); window.G9K.ready(); });
})();
