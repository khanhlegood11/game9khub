/** 8 Chặng Đường Bánh Thánh · màn hình và lượt chơi. Bản lưu và điểm ở core.js, hình ở art.js, lời kể ở text.js. */
(function () {
    'use strict';
    var C = window.BreadPathCore, A = window.BreadPathArt, TEXT = window.BREAD_PATH_TEXT, T = window.T, NS = 'http://www.w3.org/2000/svg';
    var VI = document.documentElement.lang === 'vi', L = VI ? 0 : 1;
    var $ = function (id) { return document.getElementById(id); };
    var stageEl = $('stage'), tip = $('tip'), card = $('card'), fx = $('fx'), fedBox = $('fed'), dots = $('dots');
    var VIEW_W = 640, VIEW_H = 450;
    var kept = C.clean(null), svg = null, boyG = null, pplEls = [], refillG = null;
    var stage = 0, people = [], states = [], boyX = 60, score = 0, servedCount = 0, baskB = C.CAPB, baskF = C.CAPF;
    var inRound = false, raf = null, lastT = 0, phase = 0, refillUsed = false, hinted = -1, lastHintAt = 0;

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
       mở ngay tại chỗ không hộp phủ; đợt chia vẫn chạy tiếp khi xem, vào chặng mới hay hiện thẻ kể là video dừng ngay */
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
        for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('playing', vPlaying && vStage === i);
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
        if (!vPlaying) return;
        vPlaying = false; vStage = -1;
        $('vClose').hidden = true;
        if (inRound) vFacade(); else $('vMount').textContent = '';
        paintChips();
    }
    $('vClose').onclick = vStop;

    /* ---------- cảnh ---------- */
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
    /** A loaf or a fish goes from the boy to the person. */
    function fly(kind, from, to) {
        var s = document.createElementNS(NS, 'svg');
        s.setAttribute('viewBox', '-17 -12 34 24'); s.innerHTML = kind === 'b' ? A.bread(0, 0, 1.4) : A.fish(0, 0, 1.3);
        s.style.transform = 'translate(' + (from.x - 17) + 'px,' + (from.y - 12) + 'px)';
        fx.appendChild(s);
        requestAnimationFrame(function () { requestAnimationFrame(function () { s.style.transform = 'translate(' + (to.x - 17) + 'px,' + (to.y - 12) + 'px) scale(.7)'; }); });
        setTimeout(s.remove.bind(s), 360);
    }
    function buildStage(s) {
        var worldW = C.endX(s) + 80, rx = C.refillX(s);
        svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 ' + VIEW_W + ' ' + VIEW_H);
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', TEXT.name[s][L]);
        var html = A.scene(s, worldW);
        if (rx) html += A.refillProp(rx);
        html += people.map(function (po, i) {
            return '<g class="ppl wait" data-i="' + i + '">' + A.zoneRing(po.x) + '<g class="folk">' + A.personFigure(po.x, s * 7 + i, i === 2) + '</g>' + A.bubble(po.x, C.PEOPLE[s][i]) + '</g>';
        }).join('');
        html += '<g id="boyG">' + A.boyFigure(0, baskB, baskF) + '</g>';
        svg.innerHTML = html;
        stageEl.textContent = '';
        stageEl.appendChild(svg);
        boyG = svg.querySelector('#boyG');
        pplEls = Array.prototype.slice.call(svg.querySelectorAll('.ppl'));
        refillG = rx ? svg.querySelector('.refillp') : null;
        applyStates();
        paintBoy(true);
    }
    function applyStates() {
        states.forEach(function (st, i) {
            var el = pplEls[i];
            if (!el) return;
            el.classList.toggle('wait', st === 0);
            el.classList.toggle('served', st === 1);
            el.classList.toggle('missed', st === 2);
        });
        if (refillG) refillG.style.opacity = refillUsed ? '.35' : '1';
    }
    function paintBoy(force) {
        var ph = Math.floor(boyX / 46) % 2;
        if (boyG) {
            boyG.setAttribute('transform', 'translate(' + Math.round(boyX) + ' 0)');
            if (force || ph !== phase) boyG.innerHTML = A.boyFigure(ph, baskB, baskF);
        }
        phase = ph;
        if (svg) {
            var worldW = C.endX(stage) + 80;
            var camX = Math.max(0, Math.min(worldW - VIEW_W, boyX - 230));
            svg.setAttribute('viewBox', Math.round(camX) + ' 0 ' + VIEW_W + ' ' + VIEW_H);
        }
    }
    function paintBasket(pop) {
        $('bBox').innerHTML = '<svg viewBox="0 0 120 70">' + A.basket(60, 48, 2.6) + [[30, 32], [48, 24], [66, 30], [84, 23], [96, 34]].slice(0, Math.min(baskB, 5)).map(function (q) { return A.bread(q[0], q[1], 1.25); }).join('') + '</svg><b>' + baskB + '</b>';
        $('fBox').innerHTML = '<svg viewBox="0 0 120 70">' + A.basket(60, 48, 2.6) + A.fish(46, 28, 1.7) + A.fish(78, 24, 1.7) + '</svg><b>' + baskF + '</b>';
        if (pop) { var b = $(pop); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    }
    function paintFed() {
        fedBox.textContent = T('Chặng ', 'Stage ') + (stage + 1) + ': ' + servedCount + '/' + people.length + T(' người có phần', ' fed');
        fedBox.classList.remove('bump'); void fedBox.offsetWidth; fedBox.classList.add('bump');
    }
    function paintDots() {
        dots.textContent = '';
        for (var n = 0; n < C.STAGES; n++) { var li = document.createElement('li'); li.className = n === stage && inRound ? 'here' : n < kept.done ? 'on' : ''; dots.appendChild(li); }
    }
    function save(withNow) {
        if (withNow) kept.now = { s: stage, x: Math.round(boyX), st: states.slice(), sc: score, b: baskB, f: baskF };
        var o = {}; o.progress = kept.done;
        window.G9K.save(kept, o);
    }
    function leftAhead() { return states.filter(function (v) { return v === 0; }).length; }

    /* ---------- một chặng đường ---------- */
    function serveAttempt() {
        if (!inRound || !card.hidden) return;
        var idx = C.personInZone(stage, states, boyX);
        if (idx < 0) {
            var now = performance.now();
            if (now - lastHintAt > 1400) { say(TEXT.approach[L]); lastHintAt = now; }
            return;
        }
        var po = people[idx];
        if (baskB < po.b || baskF < po.f) { say(T('Giỏ hết món này rồi, tới giỏ đầy lại ở phía trước nhé.', 'The basket is out of this one; a full basket waits ahead.')); return; }
        var pts = C.pointsFor(boyX - po.x);
        baskB -= po.b; baskF -= po.f;
        states[idx] = 1; score += pts; servedCount++;
        applyStates();
        paintBasket(po.b ? 'bBox' : 'fBox'); paintFed(); paintBoy(true);
        tone([640, 820]);
        if (boyG && pplEls[idx]) {
            var from = centre(boyG.querySelector('.bbasket') || boyG), to = centre(pplEls[idx].querySelector('.folk'));
            if (po.b) fly('b', from, to);
            if (po.f) setTimeout(function () { fly('f', centre(boyG), to); }, po.b ? 140 : 0);
            burst(to.x, to.y, 8); rise(to.x, to.y - 24, '+' + pts);
        }
        save(true);
        say(leftAhead() ? T('Còn ' + leftAhead() + ' người phía trước', leftAhead() + (leftAhead() === 1 ? ' person ahead' : ' people ahead')) : T('Đủ người rồi, đi tới cổng cuối chặng nào.', 'Everyone served; walk on to the end of the stage.'));
    }
    function step(dtMs) {
        var prevX = boyX;
        boyX += C.SPEED[stage] * dtMs / 1000;
        var rx = C.refillX(stage);
        if (rx && !refillUsed && prevX < rx && boyX >= rx) {
            refillUsed = true; baskB = C.CAPB; baskF = C.CAPF;
            applyStates(); paintBasket('bBox'); paintBoy(true);
            tone([880, 1174]);
            if (refillG) { var fc = centre(refillG); burst(fc.x, fc.y - 30, 10); }
            say(TEXT.refill[L]);
            save(true);
        }
        var missedAny = false;
        people.forEach(function (po, i) {
            if (states[i] === 0 && boyX > po.x + C.ZONE) { states[i] = 2; missedAny = true; }
        });
        if (missedAny) { applyStates(); paintFed(); say(TEXT.miss[L]); save(true); }
        var nextIdx = -1, i;
        for (i = 0; i < people.length; i++) if (states[i] === 0) { nextIdx = i; break; }
        if (nextIdx >= 0 && hinted !== nextIdx && boyX > people[nextIdx].x - 320) { hinted = nextIdx; say(TEXT.approach[L]); }
        paintBoy(false);
        if (boyX >= C.endX(stage)) { boyX = C.endX(stage); paintBoy(true); finishStage(); }
    }
    function tick(ts) {
        if (!inRound) return;
        var dt = Math.min(50, ts - (lastT || ts));
        lastT = ts;
        if (!document.hidden && dt > 0) step(dt);
        raf = requestAnimationFrame(tick);
    }
    function startStage(s, resume) {
        vStop();
        stage = s;
        people = C.peopleOf(s);
        states = resume ? resume.st.slice() : people.map(function () { return 0; });
        boyX = resume ? resume.x : 60;
        score = resume ? resume.sc : 0;
        baskB = resume ? resume.b : C.CAPB;
        baskF = resume ? resume.f : C.CAPF;
        servedCount = states.filter(function (v) { return v === 1; }).length;
        var rx = C.refillX(s);
        refillUsed = !!(rx && boyX >= rx);
        hinted = -1; phase = 0;
        buildStage(s);
        card.hidden = true;
        $('homebar').hidden = true;
        $('vChips').hidden = true;
        $('basket').hidden = false;
        fedBox.hidden = false; dots.hidden = false; $('back').hidden = false;
        $('vTitle').textContent = T('Nghe kể: ', 'Hear: ') + TEXT.name[s][L];
        vFacade();
        paintDots(); paintFed(); paintBasket();
        say(resume ? T('Đi tiếp nào.', 'Walk on.') : s === 0 ? T('Em bé đang đi. Chạm màn hình khi tới gần người chờ để dừng lại chia bánh.', 'The boy is walking. Tap the screen near a waiting person to stop and share.') : TEXT.approach[L]);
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
        window.G9K.roundEnd(score, { stats: { stage: stage + 1, served: servedCount } });
        tone([523, 659, 784, 1047], 'sine', 0.12);
        var last = stage === C.STAGES - 1;
        $('basket').hidden = true;
        show(T('Chặng ' + (stage + 1) + ' xong', 'Stage ' + (stage + 1) + ' done'), last ? TEXT.end[L] : TEXT.tell[stage][L],
            T('Điểm', 'Score') + ': ' + window.num(score) + ' · ' + servedCount + '/' + people.length + T(' người có phần', ' people fed'),
            last ? T('Xong', 'Done') : T('Chặng tiếp theo', 'Next stage'),
            function () { if (last) home(); else startStage(stage + 1); });
    }

    /* ---------- thẻ lời kể ---------- */
    function show(head, story, points, button, then, from) {
        vStop();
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
        people = C.peopleOf(stage);
        states = people.map(function () { return 0; });
        boyX = 60; score = 0; servedCount = 0;
        baskB = C.CAPB; baskF = C.CAPF; refillUsed = false;
        buildStage(stage);
        $('homebar').hidden = false;
        $('vChips').hidden = false;
        $('basket').hidden = true;
        fedBox.hidden = true; dots.hidden = true; $('back').hidden = true;
        $('vTitle').textContent = T('Nghe kể tám chặng đường', 'Hear the eight stages told');
        $('vMount').textContent = '';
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
    $('askYes').onclick = function () { $('ask').hidden = true; kept = C.clean({ best: kept.best }); var o = {}; o.progress = kept.done; window.G9K.save(kept, o); home(); };
    stageEl.addEventListener('pointerdown', function (e) { if (!e.target.closest('button')) serveAttempt(); });
    document.addEventListener('keydown', function (e) {
        if (e.code === 'Space' && inRound && card.hidden) { e.preventDefault(); serveAttempt(); }
    });

    document.title = T('8 Chặng Đường Bánh Thánh', '8 Stages of the Holy Bread Road');
    paintSound();
    $('vClose').textContent = T('Đóng', 'Close');
    renderChips();
    window.G9K.load({ progress: C.reached, show: C.label, round: ['now'] }).then(function (o) { kept = C.clean(o); home(); window.G9K.ready(); });
})();
