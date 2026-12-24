/* 상단: 로고, 주 메뉴, 문의하기, 펼침 메뉴(넓은 화면), 휴대전화 메뉴(좁은 화면).
   - 주 메뉴에 커서를 올리면 아래로 펼쳐집니다. 키보드는 아래 화살표로 들어가고 Esc로 닫습니다.
   - 첫 화면 맨 위에서는 남색 그림 위에 투명하게 얹힙니다(is-over).
   - 메뉴 밑줄(nav-line)은 지금 화면의 메뉴 아래로 옮겨 갑니다. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { SITE as S } from '../content.js';
import CM from '../lib/motion.js';
import { wide, hoverable } from '../lib/media.js';
import { onFrame } from '../lib/scroll.js';
import MegaMenu from './MegaMenu.jsx';

const clip = (v) => 'inset(0 0 ' + (100 * (1 - Math.min(1, Math.max(0, v)))).toFixed(2) + '% 0)';

export default function Header({ route, menuOpen, setMenuOpen }) {
  const location = useLocation();
  const [megaOn, setMegaOn] = useState('');          /* 펼친 메뉴 이름. 닫혀 있으면 '' */
  const [panel, setPanel] = useState('');            /* 마지막으로 펼친 메뉴(닫히는 동안에도 내용이 보이게) */
  const [megaShown, setMegaShown] = useState(false); /* 펼침 메뉴 칸이 화면에 있는지 */
  const [menuShown, setMenuShown] = useState(false); /* 휴대전화 메뉴 칸이 화면에 있는지 */
  const [art, setArt] = useState(0);                 /* 펼침 메뉴 오른쪽에 보이는 그림 번호 */
  const [atTop, setAtTop] = useState(() => window.scrollY < 24);

  const head = useRef(null), nav = useRef(null), line = useRef(null), mega = useRef(null), menu = useRef(null), burger = useRef(null);
  /* 움직이는 중인 값들. 화면을 다시 그리지 않고 바로 고칩니다 */
  const box = useRef({ mega: '', megaV: 0, mm: null, wait: 0, pos: null, na: null, menu: false, mv: 0, ma: null, route: '', first: true });

  const item = (k) => (k ? nav.current.querySelector('[data-k="' + k + '"]') : null);

  /* 메뉴 밑줄을 k 메뉴 아래로. move가 참이면 미끄러지듯 옮깁니다 */
  function lineTo(k, move) {
    const b = box.current, el = line.current, a = item(k);
    const draw = () => { el.style.transform = 'translate3d(' + b.pos.x.toFixed(2) + 'px,0,0) scaleX(' + (b.pos.w / 100).toFixed(4) + ')'; };
    if (b.na) b.na.stop();
    if (!a || !a.offsetWidth) { el.style.opacity = 0; b.pos = null; return; }
    const to = { x: a.offsetLeft, w: a.offsetWidth }, fr = b.pos;
    el.style.opacity = 1;
    if (!fr || !move) { b.pos = to; draw(); return; }
    b.na = CM.animate({ from: 0, to: 1, spring: CM.presets.snappy, onUpdate: (v) => { b.pos = { x: fr.x + (to.x - fr.x) * v, w: fr.w + (to.w - fr.w) * v }; draw(); } });
  }

  const drawMega = (v) => { box.current.megaV = v; mega.current.style.clipPath = clip(v); };

  function openMega(k) {
    const b = box.current;
    clearTimeout(b.wait);
    if (!wide.matches || k === b.mega) return;
    const was = b.mega;
    b.mega = k;
    setMegaOn(k); setPanel(k); setArt(0); setMegaShown(true);
    lineTo(k, !!b.pos);
    if (!was) {
      if (b.mm) b.mm.stop();
      b.mm = CM.animate({ from: b.megaV, to: 1, spring: CM.presets.smooth, onUpdate: drawMega });
    }
  }

  /* now가 참이면 움직임 없이 바로 닫습니다 */
  function closeMega(now) {
    const b = box.current;
    clearTimeout(b.wait);
    if (!b.mega) return;
    b.mega = '';
    setMegaOn('');
    lineTo(b.route, true);
    if (b.mm) b.mm.stop();
    if (now) { drawMega(0); setMegaShown(false); return; }
    b.mm = CM.animate({ from: b.megaV, to: 0, spring: CM.presets.snappy, onUpdate: drawMega, onDone: () => { if (!b.mega) setMegaShown(false); } });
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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    closeMega(true);
    lineTo(route, !b.first);
    b.first = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const b = box.current;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (b.mega) {
        const k = b.mega, inside = mega.current.contains(document.activeElement);
        api.current.closeMega();
        if (inside) item(k).focus();
      }
      if (b.menu) api.current.toggleMenu(false);
    };
    const onWide = () => { api.current.closeMega(true); if (b.menu) api.current.toggleMenu(false, true); api.current.lineTo(b.route, false); };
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

  const over = route === '' && atTop && !megaOn && !menuOpen;
  const current = (k) => (route === k ? 'page' : undefined);

  return (
    <>
      <header className={'top' + (over ? ' is-over' : '') + (megaOn ? ' is-mega' : '')} ref={head}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') later(() => api.current.closeMega(), 180); }}
        onPointerEnter={() => { if (box.current.mega) clearTimeout(box.current.wait); }}
        onBlur={(e) => { if (box.current.mega && mega.current.contains(e.target) && !head.current.contains(e.relatedTarget)) closeMega(); }}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="사이로 첫 화면" onPointerEnter={closeSoon}>
            <img src="/logo.png" alt="" width="138" height="26" />
            <img className="logo-w" src="/logo-white.png" alt="" width="138" height="26" />
          </Link>
          <nav className="nav" aria-label="주 메뉴" ref={nav}>
            <span className="nav-line" aria-hidden="true" ref={line}></span>
            {S.nav.map((n) => (
              <Link key={n[0]} className="nav-i" data-k={n[0]} to={'/' + n[0]} aria-current={current(n[0])}
                aria-expanded={megaOn === n[0]} aria-controls="mega"
                onPointerEnter={(e) => { if (hoverable && e.pointerType === 'mouse') later(() => openMega(n[0]), box.current.mega ? 60 : 90); }}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown') return;
                  e.preventDefault();
                  flushSync(() => openMega(n[0]));
                  const first = mega.current.querySelector('.mg.is-on a');
                  if (first) first.focus();
                }}>{n[1]}</Link>
            ))}
          </nav>
          <Link className="btn btn-main cm-press cm-press--on-brand top-cta" to="/contact" onPointerEnter={closeSoon}>문의하기</Link>
          <button className="burger cm-press" type="button" aria-expanded={menuOpen} aria-controls="menu" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            ref={burger} onClick={() => toggleMenu(!box.current.menu)}><i></i><i></i><i></i></button>
        </div>
        <div className="mega" id="mega" hidden={!megaShown} ref={mega}>
          <MegaMenu on={panel} art={art} onArt={setArt} />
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
