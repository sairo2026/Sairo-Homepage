/*!
 * comes-motion.js v1.0 (2026-12-17) — 코메스 디자인팀 인터랙션 키트
 * 의존성 없음. 순수 JS. 같은 폴더의 comes-motion.css와 함께 씁니다.
 *
 * 이 파일의 코드는 코메스 디자인팀이 직접 썼습니다. 아래 오픈소스는 "동작 방식과 수치"를 참고했고
 * 소스 코드를 옮겨 붙이지 않았습니다. 참고한 값에는 줄마다 출처를 적었습니다.
 *   - emilkowalski/vaul    (MIT, (c) 2023 Emil Kowalski)  커밋 3e97aac  바텀시트: 속도 기준 0.4px/ms, 닫힘 기준 25%, 곡선 (0.32,0.72,0,1) 0.5s
 *   - emilkowalski/sonner  (MIT, (c) 2023 Emil Kowalski)  커밋 5469621  토스트: 보이는 개수 3, 유지 4000ms, 밀어 닫기 45px
 *   - motiondivision/motion(MIT, (c) 2024 Motion B.V.)    커밋 95c12c6  스프링을 CSS linear()로 바꾸는 방식, 스프링 기본값(강성 100·감쇠 10·질량 1), bounce→감쇠비 대응
 *   - radix-ui/primitives  (MIT, (c) 2022 WorkOS)         커밋 3c6720f  대화상자 초점 가두기·Esc 닫기, 탭 방향키 이동(자동 활성)
 * 복제본 위치: _참고자료/디자인_오픈소스/<이름>/ (읽기 전용, 각 폴더에 LICENSE 보관)
 * 스프링 수식은 감쇠 조화 진동의 일반 해(교과서 물리)입니다.
 */
(function (global) {
  'use strict';
  var CM = {};
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var mq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /** 모션 줄이기 설정이 켜졌는지. 켜지면 이동·확대는 건너뛰고 CSS의 짧은 투명도 변화만 남습니다. */
  CM.reduced = function () { return !!mq.matches || CM.forceReduced === true; };

  /* ───────── 1. 스프링 ─────────
   * 두 가지로 정의할 수 있습니다.
   *   물리값: { mass, stiffness, damping }
   *   체감값: { response(초), dampingRatio(1=튕김 없음) }  ← 애플 SwiftUI의 response/dampingFraction과 같은 생각(일반 지식)
   * 반환: { at(t초, v0) → 0→1 진행값, duration(초), toLinear() → CSS linear() 문자열 }
   */
  CM.spring = function (o) {
    o = o || {};
    var m = o.mass || 1, k, c;
    if (o.response) {
      var zeta0 = o.dampingRatio == null ? 1 : o.dampingRatio;
      k = Math.pow((2 * Math.PI) / o.response, 2) * m;
      c = (4 * Math.PI * zeta0 * m) / o.response;
    } else {
      k = o.stiffness || 100; c = o.damping == null ? 10 : o.damping; // 기본값은 motion과 같은 100/10/1
    }
    var w0 = Math.sqrt(k / m), zeta = c / (2 * Math.sqrt(k * m));
    function at(t, v0) {
      v0 = v0 || 0;
      if (t <= 0) return 0;
      if (zeta < 0.9999) {
        var wd = w0 * Math.sqrt(1 - zeta * zeta);
        return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0 - v0) / wd) * Math.sin(wd * t));
      }
      if (zeta < 1.0001) return 1 - Math.exp(-w0 * t) * (1 + (w0 - v0) * t);
      var root = Math.sqrt(zeta * zeta - 1), r1 = -w0 * (zeta - root), r2 = -w0 * (zeta + root);
      var c1 = (v0 + r2) / (r1 - r2), c2 = -1 - c1;
      return 1 + c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
    }
    function settle(v0) { // 목표에서 0.1% 안에 머무르기 시작하는 시각
      var last = 0;
      for (var t = 0; t <= 4; t += 1 / 120) if (Math.abs(1 - at(t, v0)) > 0.001) last = t;
      return Math.min(4, last + 1 / 120);
    }
    var duration = settle(0);
    return {
      mass: m, stiffness: k, damping: c, dampingRatio: zeta, duration: duration, at: at, settle: settle,
      /** CSS transition-timing-function에 넣을 linear() 문자열. transition-duration은 duration과 같게 줍니다. */
      toLinear: function (points) {
        var n = points || clamp(Math.round(duration * 60), 12, 48), out = [];
        for (var i = 0; i <= n; i++) out.push(Math.round(at((i / n) * duration) * 10000) / 10000);
        out[n] = 1;
        return 'linear(' + out.join(', ') + ')';
      }
    };
  };

  /* 코메스 기본 스프링 4종 [제안값]. 이름은 쓰임새 기준입니다. */
  CM.presets = {
    snappy: CM.spring({ response: 0.30, dampingRatio: 0.86 }), // 눌림 복귀, 탭 표시줄, 토글
    smooth: CM.spring({ response: 0.45, dampingRatio: 1.00 }), // 화면 밀어 넣기, 확대 전환 (튕김 없음)
    sheet:  CM.spring({ response: 0.40, dampingRatio: 0.88 }), // 바텀시트, 당겨서 새로고침 복귀
    bouncy: CM.spring({ response: 0.50, dampingRatio: 0.70 })  // 토스트 등장, 완료 표시 같은 작은 축하
  };

  /** 스프링을 CSS 변수로 내보냅니다. --cm-spring-<이름>, --cm-spring-<이름>-dur */
  CM.exportSprings = function (root) {
    root = root || document.documentElement;
    if (!(global.CSS && CSS.supports && CSS.supports('transition-timing-function', 'linear(0, 1)'))) return false;
    Object.keys(CM.presets).forEach(function (name) {
      root.style.setProperty('--cm-spring-' + name, CM.presets[name].toLinear());
      root.style.setProperty('--cm-spring-' + name + '-dur', Math.round(CM.presets[name].duration * 1000) + 'ms');
    });
    return true;
  };

  /* ───────── 2. 값 움직이기 (끊고 이어받을 수 있는 스프링) ─────────
   * CM.animate({ from, to, velocity(단위/초), spring, onUpdate(v), onDone() }) → { stop(), value(), velocity() }
   * 손가락을 뗀 순간의 속도를 velocity로 넘기면 움직임이 끊기지 않습니다.
   */
  CM.animate = function (o) {
    var sp = o.spring || CM.presets.smooth, from = o.from, to = o.to, dist = to - from;
    var done = false, raf = 0, start = 0, cur = from, vel = o.velocity || 0;
    function finish() { if (done) return; done = true; cur = to; vel = 0; o.onUpdate && o.onUpdate(to); o.onDone && o.onDone(); }
    if (CM.reduced() || Math.abs(dist) < 0.01) { finish(); return { stop: function () {}, value: function () { return to; }, velocity: function () { return 0; } }; }
    var v0 = clamp((o.velocity || 0) / dist, -30, 30), total = sp.settle(v0); // 남은 거리가 아주 짧을 때 속도가 과하게 커지지 않게
    function frame(now) {
      if (done) return;
      if (!start) start = now;
      var t = (now - start) / 1000;
      if (t >= total) return finish();
      var p = sp.at(t, v0), p2 = sp.at(t + 0.001, v0);
      cur = from + dist * p; vel = dist * (p2 - p) / 0.001;
      o.onUpdate && o.onUpdate(cur);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () { done = true; cancelAnimationFrame(raf); },
      value: function () { return cur; },
      velocity: function () { return vel; }
    };
  };

  /* 끌기 속도 재기: 최근 100ms 표본으로 px/ms */
  function tracker() {
    var s = [];
    return {
      add: function (v) { var t = performance.now(); s.push([t, v]); while (s.length > 2 && t - s[0][0] > 100) s.shift(); },
      velocity: function () { if (s.length < 2) return 0; var a = s[0], b = s[s.length - 1], dt = b[0] - a[0]; return dt > 0 ? (b[1] - a[1]) / dt : 0; }
    };
  }
  /* 끝을 넘겨 끌 때의 저항. iOS 스크롤 끝 저항과 같은 꼴의 식(일반 지식, 상수 0.55) */
  CM.rubber = function (over, dim) { return (1 - 1 / ((over * 0.55) / dim + 1)) * dim; };

  /* ───────── 3. 눌림 피드백 ─────────
   * .cm-press 요소: 누르면 scale 0.97 + 어두운 덮개, 떼면 스프링으로 복귀. 10px 넘게 움직이면(스크롤) 취소.
   */
  CM.press = function (root) {
    root = root || document;
    var active = null, sx = 0, sy = 0;
    function release() { if (active) { active.classList.remove('is-pressed'); active = null; } }
    root.addEventListener('pointerdown', function (e) {
      var el = e.target.closest && e.target.closest('.cm-press');
      if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      active = el; sx = e.clientX; sy = e.clientY; el.classList.add('is-pressed');
    }, { passive: true });
    root.addEventListener('pointermove', function (e) {
      if (active && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) release();
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function (t) { root.addEventListener(t, release, { passive: true, capture: true }); });
  };

  /* ───────── 4. 바텀시트 ─────────
   * 마크업:
   *   <div class="cm-sheet-root" hidden>
   *     <div class="cm-sheet-backdrop"></div>
   *     <div class="cm-sheet" role="dialog" aria-modal="true" aria-labelledby="제목id" tabindex="-1">
   *       <div class="cm-sheet-handle" aria-hidden="true"></div>
   *       <div class="cm-sheet-body">내용</div>
   *     </div>
   *   </div>
   * CM.sheet(rootEl, { snaps:[0.5, 0.92], dismissible:true, background:화면요소, onClose })
   *   snaps: 담는 상자 높이 대비 보이는 높이. 마지막 값이 시트의 실제 높이.
   * 끌기는 손잡이·머리 영역에서 시작합니다. 내용이 스크롤되지 않을 때는 내용 영역에서도 끌 수 있습니다.
   */
  CM.sheet = function (root, opts) {
    opts = opts || {};
    var sheet = root.querySelector('.cm-sheet'), backdrop = root.querySelector('.cm-sheet-backdrop'), body = root.querySelector('.cm-sheet-body');
    var snaps = (opts.snaps || [0.92]).slice().sort(function (a, b) { return a - b; });
    var dismissible = opts.dismissible !== false, bg = opts.background || null;
    var H = 0, boxH = 0, y = 0, anim = null, isOpen = false, lastFocus = null;
    var VELOCITY = 0.4, CLOSE_RATIO = 0.25; // vaul constants.ts의 VELOCITY_THRESHOLD, CLOSE_THRESHOLD

    function measure() {
      boxH = root.getBoundingClientRect().height || global.innerHeight;
      H = Math.round(boxH * snaps[snaps.length - 1]);
      sheet.style.height = H + 'px';
      if (body) body.style.touchAction = body.scrollHeight > body.clientHeight + 1 ? 'pan-y' : 'none';
    }
    function snapY(i) { return H - boxH * snaps[i]; }
    function render(v) {
      y = v;
      sheet.style.transform = 'translate3d(0,' + v.toFixed(2) + 'px,0)';
      var shown = clamp((H - v) / (H - snapY(0)), 0, 1);
      backdrop.style.opacity = shown.toFixed(3);
      if (bg && !CM.reduced()) { // 뒤 화면을 살짝 물립니다
        var p = clamp((H - v) / H, 0, 1);
        bg.style.transform = 'scale(' + (1 - 0.05 * p).toFixed(4) + ')';
        bg.style.borderRadius = (16 * p).toFixed(1) + 'px';
      }
    }
    function go(target, velocity, after) {
      if (anim) anim.stop();
      anim = CM.animate({ from: y, to: target, velocity: velocity || 0, spring: CM.presets.sheet, onUpdate: render, onDone: after });
    }
    function open(i) {
      if (isOpen) return snapTo(i == null ? 0 : i);
      isOpen = true; lastFocus = document.activeElement;
      root.hidden = false; measure(); render(H);
      void sheet.offsetWidth; // 모션 줄이기일 때 투명도 변화가 보이도록 한 번 그린 뒤 표시
      root.classList.add('is-open');
      go(snapY(i == null ? 0 : i));
      sheet.focus({ preventScroll: true });
      document.addEventListener('keydown', onKey, true);
    }
    function close() {
      if (!isOpen) return;
      isOpen = false; root.classList.remove('is-open');
      document.removeEventListener('keydown', onKey, true);
      go(H, anim ? anim.velocity() : 0, function () {
        root.hidden = true;
        if (bg) { bg.style.transform = ''; bg.style.borderRadius = ''; }
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
        opts.onClose && opts.onClose();
      });
    }
    function snapTo(i) { go(snapY(clamp(i, 0, snaps.length - 1))); }

    // 초점 가두기와 Esc (radix dialog·focus-scope와 같은 동작)
    function onKey(e) {
      if (e.key === 'Escape' && dismissible) { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = sheet.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])');
      if (!f.length) { e.preventDefault(); sheet.focus(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    backdrop.addEventListener('click', function () { if (dismissible) close(); });

    // 끌기
    var drag = null;
    function swallowClick() { // 끌고 난 뒤 따라오는 click 한 번은 버립니다(바깥 누르기로 닫히지 않게)
      var h = function (ev) { ev.stopPropagation(); ev.preventDefault(); };
      global.addEventListener('click', h, true);
      var off = function () { setTimeout(function () { global.removeEventListener('click', h, true); }, 0); global.removeEventListener('pointerup', off, true); global.removeEventListener('pointercancel', off, true); };
      global.addEventListener('pointerup', off, true); global.addEventListener('pointercancel', off, true);
    }
    sheet.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var inBody = body && body.contains(e.target);
      if (inBody && body.scrollHeight > body.clientHeight + 1) return; // 스크롤되는 내용은 스크롤이 우선
      if (e.target.closest('input,textarea,select')) return;
      drag = { id: e.pointerId, startY: e.clientY, base: y, moved: false, tr: tracker() };
    });
    // 이동·놓기는 창 전체에서 받습니다. 빠르게 튕기면 손가락이 시트 밖으로 먼저 나가기 때문입니다.
    global.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.startY;
      if (!drag.moved) {
        if (Math.abs(dy) < 4) return;
        drag.moved = true; if (anim) anim.stop();
        sheet.classList.add('is-dragging'); swallowClick();
      }
      var raw = drag.base + dy, top = snapY(snaps.length - 1);
      if (raw < top) raw = top - CM.rubber(top - raw, boxH);          // 위로 넘겨 끌면 저항
      if (!dismissible && raw > snapY(0)) raw = snapY(0) + CM.rubber(raw - snapY(0), boxH);
      raw = Math.min(raw, H);
      drag.tr.add(raw); render(raw);
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null; sheet.classList.remove('is-dragging');
      if (!d.moved) return;
      var v = d.tr.velocity(); // px/ms, 아래가 +
      var stops = snaps.map(function (_, i) { return snapY(i); });
      if (dismissible) stops.push(H);
      stops.sort(function (a, b) { return a - b; });
      var target;
      if (Math.abs(v) > VELOCITY) { // 빠르게 튕기면 그 방향의 다음 멈춤 자리로
        var next = v > 0 ? stops.filter(function (s) { return s > y + 1; }) : stops.filter(function (s) { return s < y - 1; }).reverse();
        target = next.length ? next[0] : (v > 0 ? stops[stops.length - 1] : stops[0]);
      } else {                      // 천천히 놓으면 가까운 자리로. 닫힘은 가장 낮은 자리에서 25% 넘게 내렸을 때만
        target = stops.reduce(function (a, b) { return Math.abs(b - y) < Math.abs(a - y) ? b : a; });
        if (dismissible && target === H && (y - snapY(0)) < (H - snapY(0)) * CLOSE_RATIO) target = snapY(0);
      }
      if (target >= H && dismissible) {
        isOpen = true; // close()가 이어받도록
        anim = { stop: function () {}, velocity: function () { return v * 1000; } };
        close();
      } else go(target, v * 1000);
    }
    global.addEventListener('pointerup', end);
    global.addEventListener('pointercancel', end);
    global.addEventListener('resize', function () { if (isOpen) { measure(); render(snapY(0)); } });

    return { open: open, close: close, snapTo: snapTo, isOpen: function () { return isOpen; } };
  };

  /* ───────── 5. 토스트 스택 ─────────
   * CM.toast('저장했어요', { container, action:{label:'실행 취소', onClick}, duration:4000, tone:'default'|'danger' })
   * 최신이 맨 앞, 이전 것은 뒤로 물러나 작아집니다. 아래로 45px 넘게 밀면 닫힙니다. 누르고 있는 동안 시간이 멈춥니다.
   */
  var toasters = new WeakMap();
  CM.toast = function (message, o) {
    o = o || {};
    var host = o.container || document.body, st = toasters.get(host);
    if (!st) {
      var ol = document.createElement('ol');
      ol.className = 'cm-toaster'; ol.setAttribute('aria-label', '알림');
      host.appendChild(ol); st = { el: ol, items: [] }; toasters.set(host, st);
    }
    var VISIBLE = 3, LIFETIME = 4000, SWIPE = 45; // sonner index.tsx의 VISIBLE_TOASTS_AMOUNT, TOAST_LIFETIME, SWIPE_THRESHOLD
    var li = document.createElement('li');
    li.className = 'cm-toast' + (o.tone === 'danger' ? ' cm-toast--danger' : '');
    li.setAttribute('role', o.tone === 'danger' ? 'alert' : 'status');
    li.setAttribute('aria-live', o.tone === 'danger' ? 'assertive' : 'polite');
    var span = document.createElement('span'); span.className = 'cm-toast-text'; span.textContent = message; li.appendChild(span);
    var item = { el: li, timer: 0, left: o.duration || LIFETIME, since: 0 };
    if (o.action) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'cm-toast-action cm-press'; b.textContent = o.action.label;
      b.addEventListener('click', function () { o.action.onClick && o.action.onClick(); dismiss(); });
      li.appendChild(b);
    }
    function layout() {
      st.items.forEach(function (it, idx) {
        var depth = st.items.length - 1 - idx; // 0이 맨 앞
        it.el.style.setProperty('--cm-depth', depth);
        it.el.classList.toggle('is-hidden', depth >= VISIBLE);
        it.el.setAttribute('aria-hidden', depth >= VISIBLE ? 'true' : 'false');
      });
    }
    function run() { item.since = Date.now(); item.timer = setTimeout(dismiss, item.left); }
    function hold() { clearTimeout(item.timer); item.left -= Date.now() - item.since; if (item.left < 800) item.left = 800; }
    function dismiss() {
      if (item.gone) return; item.gone = true; clearTimeout(item.timer);
      li.classList.add('is-leaving');
      var i = st.items.indexOf(item); if (i > -1) st.items.splice(i, 1);
      layout();
      setTimeout(function () { li.remove(); }, CM.reduced() ? 130 : 220);
    }
    // 밀어 닫기
    var sw = null;
    li.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; sw = { y: e.clientY, id: e.pointerId }; hold(); try { li.setPointerCapture(e.pointerId); } catch (_) {} });
    li.addEventListener('pointermove', function (e) {
      if (!sw || e.pointerId !== sw.id) return;
      var dy = Math.max(0, e.clientY - sw.y); li.style.setProperty('--cm-swipe', dy + 'px'); li.classList.add('is-swiping');
    });
    function swEnd(e) {
      if (!sw || e.pointerId !== sw.id) return;
      var dy = e.clientY - sw.y; sw = null; li.classList.remove('is-swiping');
      if (dy > SWIPE) dismiss(); else { li.style.setProperty('--cm-swipe', '0px'); run(); }
    }
    li.addEventListener('pointerup', swEnd); li.addEventListener('pointercancel', swEnd);

    st.el.appendChild(li); st.items.push(item);
    li.classList.add('is-entering'); layout();
    requestAnimationFrame(function () { requestAnimationFrame(function () { li.classList.remove('is-entering'); }); });
    run();
    return { dismiss: dismiss };
  };

  /* ───────── 6. 화면 전환 ─────────
   * 담는 상자: <div class="cm-stack"><section class="cm-screen">첫 화면</section> ...</div>
   * var nav = CM.stack(상자);
   * nav.push(screenEl)                    밀어 넣기: 새 화면이 오른쪽에서 들어오고 아래 화면은 왼쪽으로 30% 물러남
   * nav.push(screenEl, {type:'zoom', from: 카드요소})  확대 전환: 카드 자리에서 화면 전체로 펼쳐짐
   * nav.pop()                             되돌아가기. 밀어 넣은 화면은 왼쪽 가장자리(24px)에서 끌어 되돌릴 수도 있습니다.
   */
  CM.stack = function (box) {
    var list = Array.prototype.slice.call(box.querySelectorAll(':scope > .cm-screen:not([hidden])')).map(function (el) { return { el: el, type: 'root' }; });
    var busy = null;
    function W() { return box.clientWidth; }
    function slide(top, under, p) { // p: 0=들어오기 전, 1=다 들어옴
      top.style.transform = 'translate3d(' + ((1 - p) * W()).toFixed(2) + 'px,0,0)';
      top.style.boxShadow = p > 0 && p < 1 ? '-8px 0 24px rgba(17,24,38,' + (0.10 * p).toFixed(3) + ')' : '';
      if (under) { under.style.transform = 'translate3d(' + (-0.3 * p * W()).toFixed(2) + 'px,0,0)'; under.style.filter = 'brightness(' + (1 - 0.08 * p).toFixed(3) + ')'; }
    }
    function zoom(top, under, p, r) {
      var w = W(), h = box.clientHeight, inv = 1 - p;
      top.style.clipPath = 'inset(' + (r.top * inv).toFixed(1) + 'px ' + ((w - r.right) * inv).toFixed(1) + 'px ' + ((h - r.bottom) * inv).toFixed(1) + 'px ' + (r.left * inv).toFixed(1) + 'px round ' + (r.radius * inv).toFixed(1) + 'px)';
      top.style.opacity = clamp(p * 4, 0, 1).toFixed(3);
      if (under) under.style.transform = 'scale(' + (1 - 0.04 * p).toFixed(4) + ')';
    }
    function clean(el) { el.style.transform = ''; el.style.boxShadow = ''; el.style.filter = ''; el.style.clipPath = ''; el.style.opacity = ''; }
    function rectOf(el) {
      var b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { top: r.top - b.top, left: r.left - b.left, right: r.right - b.left, bottom: r.bottom - b.top, radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 };
    }
    function push(el, o) {
      o = o || {};
      if (busy) return;
      var under = list[list.length - 1], entry = { el: el, type: o.type === 'zoom' && o.from ? 'zoom' : 'slide', from: o.from || null, focusBack: document.activeElement };
      if (entry.type === 'zoom') entry.rect = rectOf(o.from);
      if (el.parentNode !== box) box.appendChild(el);
      el.hidden = false; el.classList.add('cm-screen');
      var draw = entry.type === 'zoom' ? function (p) { zoom(el, under && under.el, p, entry.rect); } : function (p) { slide(el, under && under.el, p); };
      draw(0); list.push(entry);
      busy = CM.animate({ from: 0, to: 1, spring: CM.presets.smooth, onUpdate: draw, onDone: function () {
        busy = null; clean(el); if (under) { clean(under.el); under.el.setAttribute('aria-hidden', 'true'); under.el.inert = true; }
        var h = el.querySelector('[data-cm-focus],h1,h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      } });
    }
    function pop(fromP, velocity) {
      if (busy || list.length < 2) return;
      var top = list.pop(), under = list[list.length - 1];
      under.el.removeAttribute('aria-hidden'); under.el.inert = false;
      if (top.type === 'zoom' && top.from && top.from.isConnected) top.rect = rectOf(top.from);
      var draw = top.type === 'zoom' ? function (p) { zoom(top.el, under.el, p, top.rect); } : function (p) { slide(top.el, under.el, p); };
      busy = CM.animate({ from: fromP == null ? 1 : fromP, to: 0, velocity: velocity || 0, spring: CM.presets.smooth, onUpdate: draw, onDone: function () {
        busy = null; top.el.hidden = true; clean(top.el); clean(under.el);
        if (top.focusBack && top.focusBack.focus) top.focusBack.focus({ preventScroll: true });
      } });
    }
    // 왼쪽 가장자리 끌어 되돌아가기 (밀어 넣은 화면만)
    var g = null;
    box.addEventListener('pointerdown', function (e) {
      if (busy || list.length < 2 || CM.reduced()) return;
      var top = list[list.length - 1]; if (top.type !== 'slide') return;
      var x = e.clientX - box.getBoundingClientRect().left; if (x > 24) return;
      g = { id: e.pointerId, x: e.clientX, tr: tracker(), p: 1, moved: false };
    });
    global.addEventListener('pointermove', function (e) {
      if (!g || e.pointerId !== g.id) return;
      var dx = e.clientX - g.x; if (!g.moved && dx < 6) return;
      if (!g.moved) { g.moved = true; list[list.length - 2].el.removeAttribute('aria-hidden'); }
      g.p = clamp(1 - dx / W(), 0, 1); g.tr.add(g.p);
      slide(list[list.length - 1].el, list[list.length - 2].el, g.p);
    });
    function gEnd(e) {
      if (!g || e.pointerId !== g.id) return;
      var s = g; g = null; if (!s.moved) return;
      var v = s.tr.velocity() * 1000; // 진행값/초, 되돌아가는 쪽이 −
      if (s.p < 0.5 || v < -1.2) pop(s.p, v);
      else {
        var top = list[list.length - 1].el, under = list[list.length - 2].el;
        busy = CM.animate({ from: s.p, to: 1, velocity: v, spring: CM.presets.smooth, onUpdate: function (p) { slide(top, under, p); }, onDone: function () { busy = null; clean(top); clean(under); under.setAttribute('aria-hidden', 'true'); } });
      }
    }
    global.addEventListener('pointerup', gEnd); global.addEventListener('pointercancel', gEnd);
    return { push: push, pop: function () { pop(); }, depth: function () { return list.length; } };
  };

  /* ───────── 7. 당겨서 새로고침 ─────────
   * CM.pullToRefresh(스크롤요소, function onRefresh() { return Promise; })
   * 스크롤 요소의 첫 자식이 내용 묶음이어야 합니다. 64px 넘게 당기고 놓으면 새로고침. 당기는 동안은 저항이 걸립니다.
   * 터치는 touch 이벤트로(브라우저 스크롤과 다투지 않게), 마우스는 pointer 이벤트로 받습니다.
   */
  CM.pullToRefresh = function (scroller, onRefresh) {
    var content = scroller.firstElementChild, THRESHOLD = 64, HOLD = 56, st = null, busy = false, anim = null, pull = 0;
    var ind = document.createElement('div');
    ind.className = 'cm-ptr'; ind.setAttribute('role', 'status'); ind.setAttribute('aria-live', 'polite');
    ind.innerHTML = '<span class="cm-ptr-spinner" aria-hidden="true"></span><span class="cm-ptr-label cm-visually-hidden"></span>';
    scroller.insertBefore(ind, content);
    var spinner = ind.firstChild, label = ind.lastChild;
    function render(v) {
      pull = v;
      content.style.transform = v ? 'translate3d(0,' + v.toFixed(1) + 'px,0)' : '';
      ind.style.transform = 'translate3d(0,' + (v - HOLD).toFixed(1) + 'px,0)';
      ind.style.opacity = clamp(v / THRESHOLD, 0, 1).toFixed(2);
      if (!busy) spinner.style.transform = 'rotate(' + Math.round(v * 4) + 'deg)';
      ind.classList.toggle('is-armed', v >= THRESHOLD);
    }
    function to(target, after) { if (anim) anim.stop(); anim = CM.animate({ from: pull, to: target, spring: CM.presets.sheet, onUpdate: render, onDone: after }); }
    function start(y) { if (busy || scroller.scrollTop > 0) return; st = { y: y, active: false }; }
    function move(y, ev) {
      if (!st) return;
      var dy = y - st.y;
      if (!st.active) { if (dy < 6 || scroller.scrollTop > 0) { if (dy < 0) st = null; return; } st.active = true; st.y = y; dy = 0; if (anim) anim.stop(); }
      if (ev && ev.cancelable) ev.preventDefault();
      render(CM.rubber(Math.max(0, dy), scroller.clientHeight * 0.6));
    }
    function end() {
      if (!st) return; var was = st.active; st = null; if (!was) return;
      if (pull >= THRESHOLD) {
        busy = true; ind.classList.add('is-loading'); spinner.style.transform = ''; label.textContent = '새로 불러오는 중';
        to(HOLD);
        Promise.resolve(onRefresh && onRefresh()).catch(function () {}).then(function () {
          busy = false; ind.classList.remove('is-loading'); label.textContent = '새로 불러왔어요'; to(0);
        });
      } else to(0);
    }
    scroller.addEventListener('touchstart', function (e) { start(e.touches[0].clientY); }, { passive: true });
    scroller.addEventListener('touchmove', function (e) { move(e.touches[0].clientY, e); }, { passive: false });
    scroller.addEventListener('touchend', end); scroller.addEventListener('touchcancel', end);
    scroller.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) start(e.clientY); });
    global.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') move(e.clientY, e); });
    global.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') end(); });
    render(0);
  };

  /* ───────── 8. 탭 전환 ─────────
   * <div class="cm-tabs" role="tablist" aria-label="…">
   *   <button role="tab" aria-selected="true" aria-controls="p1" id="t1">…</button> … <span class="cm-tabs-indicator"></span>
   * </div>
   * <div role="tabpanel" id="p1" aria-labelledby="t1">…</div>
   * 방향키·Home·End로 옮기면 바로 선택됩니다(radix tabs의 기본 activationMode가 automatic인 것과 같음).
   */
  CM.tabs = function (el, onChange) {
    var tabs = Array.prototype.slice.call(el.querySelectorAll('[role="tab"]')), ind = el.querySelector('.cm-tabs-indicator');
    var pos = { x: 0, w: 0 }, ax = null, aw = null, cur = Math.max(0, tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; }));
    function draw() { if (ind) { ind.style.transform = 'translate3d(' + pos.x.toFixed(2) + 'px,0,0)'; ind.style.width = pos.w.toFixed(2) + 'px'; } }
    function target(i) { var t = tabs[i]; return { x: t.offsetLeft, w: t.offsetWidth }; }
    function select(i, instant) {
      var prev = cur; cur = i;
      tabs.forEach(function (t, k) {
        var on = k === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) { p.hidden = !on; if (on && !instant) { p.classList.remove('cm-panel-in', 'cm-panel-in-back'); void p.offsetWidth; p.classList.add(i >= prev ? 'cm-panel-in' : 'cm-panel-in-back'); } }
      });
      var to = target(i);
      if (instant) { pos = to; draw(); return; }
      if (ax) ax.stop(); if (aw) aw.stop();
      ax = CM.animate({ from: pos.x, to: to.x, spring: CM.presets.snappy, onUpdate: function (v) { pos.x = v; draw(); } });
      aw = CM.animate({ from: pos.w, to: to.w, spring: CM.presets.snappy, onUpdate: function (v) { pos.w = v; draw(); } });
      onChange && onChange(i);
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { if (i !== cur) select(i); }); });
    el.addEventListener('keydown', function (e) {
      var n = { ArrowRight: (cur + 1) % tabs.length, ArrowLeft: (cur - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
      if (n == null) return; e.preventDefault(); select(n); tabs[n].focus();
    });
    global.addEventListener('resize', function () { pos = target(cur); draw(); });
    select(cur, true);
    return { select: select, current: function () { return cur; } };
  };

  /* ───────── 9. 제품 토큰 불러오기 (선택) ─────────
   * 기본값은 comes-motion.css에 사이로 tokens.json v1.0.0 값으로 적혀 있습니다.
   * 웹 서버로 띄운 화면이면 CM.loadTokens('…/tokens/tokens.json')으로 원본을 읽어 CSS 변수를 덮어씁니다.
   * (file:// 로 연 화면에서는 브라우저가 fetch를 막아 false를 돌려주고 기본값을 그대로 씁니다.)
   */
  CM.loadTokens = function (url, root) {
    root = root || document.documentElement;
    return fetch(url).then(function (r) { return r.json(); }).then(function (t) {
      function ref(v) { var m = /^\{(\w+)\.(\w+)\}$/.exec(v); return m && t.primitive[m[1]] && t.primitive[m[1]][m[2]] ? t.primitive[m[1]][m[2]].$value : v; }
      var s = t.semantic, set = function (k, v) { if (v != null) root.style.setProperty(k, typeof v === 'number' ? v + 'px' : ref(v)); };
      set('--cm-bg', s.bg.page); set('--cm-bg-subtle', s.bg.subtle); set('--cm-bg-sunken', s.bg.sunken); set('--cm-dim', s.bg.dim);
      set('--cm-surface', s.surface.card); set('--cm-inverse', s.surface.inverse);
      set('--cm-fg-strong', s.fg.strong); set('--cm-fg', s.fg['default']); set('--cm-fg-muted', s.fg.muted); set('--cm-on-brand', s.fg['on-brand']);
      set('--cm-border', s.border['default']); set('--cm-brand', s.brand['default']); set('--cm-brand-pressed', s.brand.pressed); set('--cm-brand-subtle', s.brand.subtle);
      set('--cm-danger', s.status.danger); set('--cm-success', s.status.success);
      ['sm', 'md', 'lg', 'sheet', 'full'].forEach(function (k) { set('--cm-radius-' + k, t.radius[k]); });
      ['fast', 'base', 'slow'].forEach(function (k) { root.style.setProperty('--cm-dur-' + k, t.motion.duration[k] + 'ms'); });
      ['standard', 'enter', 'exit'].forEach(function (k) { root.style.setProperty('--cm-ease-' + k, t.motion.easing[k]); });
      set('--cm-touch', t.size['touch-min']); set('--cm-pressed-overlay', t.state['pressed-overlay']);
      root.style.setProperty('--cm-disabled-opacity', t.state['disabled-opacity']);
      return true;
    }).catch(function () { return false; });
  };

  /** 한 번에 켜기: 스프링 CSS 변수 내보내기 + 눌림 피드백 */
  CM.init = function (root) { CM.exportSprings(); CM.press(root || document); return CM; };

  global.ComesMotion = CM;
})(window);
