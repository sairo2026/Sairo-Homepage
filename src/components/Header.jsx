/* 상단: 로고, 주 메뉴, 문의하기, 펼침 메뉴(넓은 화면), 휴대전화 메뉴(좁은 화면).
   - 회사 소개와 서비스에 커서를 올리면 바로 아래에 작은 목록이 뜹니다(DROP). 키보드는 아래 화살표로 들어가고 Esc로 닫습니다.
   - 첫 화면 맨 위에서는 남색 그림 위에 투명하게 얹힙니다(is-over).
   - 메뉴 밑줄(nav-line)은 지금 화면의 메뉴 아래로 옮겨 갑니다. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { SITE as S } from '../content.js';
import CM from '../lib/motion.js';
import { wide, hoverable } from '../lib/media.js';
import { onFrame } from '../lib/scroll.js';
import State from './State.jsx';

/* 메뉴 아래에 뜨는 작은 목록. [글, 주소, 옆에 붙는 표시]. 목록이 없는 메뉴(구성원, 뉴스)는 바로 이동합니다 */
const DROP = {
  about: [['미션과 비전', '/about#mission'], ['기업 철학', '/about#idea'], ['핵심 가치', '/about#rule'], ['사업 발굴 및 제품화', '/about#way'], ['핵심 역량', '/about#skill'], ['연혁', '/about#history'], ['협력 분야', '/about#partner'], ['회사 개요', '/about#info']],
  services: S.order.map((k) => [S.services[k].name, '/services/' + k, <State s={S.services[k]} key={k} />]),
};

const clip = (v) => 'inset(0 0 ' + (100 * (1 - Math.min(1, Math.max(0, v)))).toFixed(2) + '% 0)';

export default function Header({ route, menuOpen, setMenuOpen }) {
  const location = useLocation();
  const [megaOn, setMegaOn] = useState('');          /* 목록이 열린 메뉴 이름. 닫혀 있으면 '' */
  const [menuShown, setMenuShown] = useState(false); /* 휴대전화 메뉴 칸이 화면에 있는지 */
  const [atTop, setAtTop] = useState(() => window.scrollY < 24);

  const head = useRef(null), nav = useRef(null), line = useRef(null), menu = useRef(null), burger = useRef(null);
  /* 움직이는 중인 값들. 화면을 다시 그리지 않고 바로 고칩니다 */
  const box = useRef({ mega: '', wait: 0, pos: null, na: null, menu: false, mv: 0, ma: null, route: '', first: true });

  const item = (k) => (k ? nav.current.querySelector('[data-k="' + k + '"]') : null);

  /* 메뉴 밑줄을 k 메뉴 아래로. move가 참이면 미끄러지듯 옮깁니다 */
  function lineTo(k, move) {
    const b = box.current, el = line.current, a = item(k);
    const draw = () => { el.style.transform = 'translate3d(' + b.pos.x.toFixed(2) + 'px,0,0) scaleX(' + (b.pos.w / 100).toFixed(4) + ')'; };
    if (b.na) b.na.stop();
    if (!a || !a.offsetWidth) { el.style.opacity = 0; b.pos = null; return; }
    const to = { x: a.getBoundingClientRect().left - nav.current.getBoundingClientRect().left, w: a.offsetWidth }, fr = b.pos;
    el.style.opacity = 1;
    if (!fr || !move) { b.pos = to; draw(); return; }
    b.na = CM.animate({ from: 0, to: 1, spring: CM.presets.snappy, onUpdate: (v) => { b.pos = { x: fr.x + (to.x - fr.x) * v, w: fr.w + (to.w - fr.w) * v }; draw(); } });
  }

  function openMega(k) {
    const b = box.current;
    clearTimeout(b.wait);
    if (!wide.matches || !DROP[k] || k === b.mega) return;
    b.mega = k;
    setMegaOn(k);
    lineTo(k, !!b.pos);
  }

  function closeMega() {
    const b = box.current;
    clearTimeout(b.wait);
    if (!b.mega) return;
    b.mega = '';
    setMegaOn('');
    lineTo(b.route, true);
  }

  /* 휴대전화 메뉴 열고 닫기. quiet가 참이면 닫을 때 단추로 초점을 돌려보내지 않습니다 */
  function toggleMenu(open, quiet) {
    const b = box.current;
    b.menu = open;
    setMenuOpen(open);
    if (b.ma) b.ma.stop();
    if (open) setMenuShown(true);
    b.ma = CM.animate({
      from: b.mv, to: open ? 1 : 0, spring: CM.presets.sheet,
      onUpdate: (v) => { b.mv = v; menu.current.style.clipPath = clip(v); },
      onDone: () => { if (!open) setMenuShown(false); },
    });
    if (!open && !quiet) burger.current.focus();
  }

  /* 창 전체에 거는 일들이 늘 최신 함수를 부르게 담아 둡니다 */
  const api = useRef(null);
  useEffect(() => { api.current = { lineTo, closeMega, toggleMenu }; });

  /* 화면이 바뀌면 열린 메뉴를 닫고 밑줄을 옮깁니다 */
  useLayoutEffect(() => {
    const b = box.current;
    b.route = route;
    /* 열려 있을 때만 닫습니다(닫혀 있으면 아무 일도 하지 않음) */
    if (b.menu) toggleMenu(false, true);
    closeMega();
    lineTo(route, !b.first);
    b.first = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const b = box.current;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (b.mega) {
        const k = b.mega, inside = !!(document.activeElement && document.activeElement.closest('.drop'));
        api.current.closeMega();
        if (inside) item(k).focus();
      }
      if (b.menu) api.current.toggleMenu(false);
    };
    const onWide = () => { api.current.closeMega(); if (b.menu) api.current.toggleMenu(false, true); api.current.lineTo(b.route, false); };
    const onResize = () => api.current.lineTo(b.route, false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    const off = onFrame(() => setAtTop(window.scrollY < 24));
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      window.removeEventListener('resize', onResize);
      off();
    };
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('is-menu', menuOpen); }, [menuOpen]);

  /* 커서로 여닫을 때는 조금 기다렸다가 움직입니다 */
  const later = (fn, ms) => { const b = box.current; clearTimeout(b.wait); b.wait = setTimeout(fn, ms); };
  const closeSoon = (e) => { if (e.pointerType === 'mouse') later(() => api.current.closeMega(), 120); };

  const over = route === '' && atTop && !menuOpen;
  const current = (k) => (route === k ? 'page' : undefined);

  return (
    <>
      <header className={'top' + (over ? ' is-over' : '')} ref={head}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') later(() => api.current.closeMega(), 180); }}
        onPointerEnter={() => { if (box.current.mega) clearTimeout(box.current.wait); }}
        onBlur={(e) => { if (box.current.mega && !nav.current.contains(e.relatedTarget)) closeMega(); }}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="사이로 첫 화면" onPointerEnter={closeSoon}>
            <img src="/logo.png" alt="" width="138" height="26" />
            <img className="logo-w" src="/logo-white.png" alt="" width="138" height="26" />
          </Link>
          <nav className="nav" aria-label="주 메뉴" ref={nav}>
            <span className="nav-line" aria-hidden="true" ref={line}></span>
            {S.nav.map((n) => {
              const d = DROP[n[0]], on = megaOn === n[0];
              return (
                <div className="nav-w" key={n[0]}>
                  <Link className="nav-i" data-k={n[0]} to={'/' + n[0]} aria-current={current(n[0])}
                    aria-expanded={d ? on : undefined}
                    onPointerEnter={(e) => {
                      if (!hoverable || e.pointerType !== 'mouse') return;
                      if (d) later(() => openMega(n[0]), box.current.mega ? 60 : 90); else later(() => api.current.closeMega(), 120);
                    }}
                    onKeyDown={(e) => {
                      if (!d || e.key !== 'ArrowDown') return;
                      e.preventDefault();
                      flushSync(() => openMega(n[0]));
                      const first = e.currentTarget.parentElement.querySelector('.drop a');
                      if (first) first.focus();
                    }}>
                    {n[1]}
                    {d && <svg className="nav-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </Link>
                  {d && (
                    <div className={'drop' + (on ? ' is-on' : '')} inert={!on}>
                      <ul aria-label={n[1] + ' 메뉴'}>
                        {d.map((x) => <li key={x[1]}><Link to={x[1]}>{x[0]}{x[2]}</Link></li>)}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <Link className="btn btn-main cm-press cm-press--on-brand top-cta" to="/contact" onPointerEnter={closeSoon}>문의하기</Link>
          <button className="burger cm-press" type="button" aria-expanded={menuOpen} aria-controls="menu" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            ref={burger} onClick={() => toggleMenu(!box.current.menu)}><i></i><i></i><i></i></button>
        </div>
      </header>
      <div className="menu" id="menu" hidden={!menuShown} ref={menu}>
        <nav aria-label="모바일 메뉴">
          {S.nav.map((n) => <Link key={n[0]} className="menu-i cm-press cm-press--row" data-k={n[0]} to={'/' + n[0]} aria-current={current(n[0])}>{n[1]}</Link>)}
          <Link className="menu-i cm-press cm-press--row" data-k="contact" to="/contact" aria-current={current('contact')}>문의하기</Link>
        </nav>
      </div>
    </>
  );
}
