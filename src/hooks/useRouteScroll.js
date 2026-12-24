/* 화면이 바뀔 때의 스크롤과 초점.
   새 화면: 맨 위로 가고 제목(h1)에 초점. 뒤로 가기: 보던 자리로. 같은 화면의 다른 구역: 부드럽게 옮김. */
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { spotOf } from '../lib/paths.js';
import { goSpot, scrollTop } from '../lib/scroll.js';

export default function useRouteScroll(mainRef) {
  const location = useLocation();
  const navType = useNavigationType();
  const seen = useRef({});   /* 주소마다 보던 자리 */
  const prev = useRef(null); /* 바로 앞 주소 */
  const url = useRef('');

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const keep = () => { seen.current[url.current] = window.scrollY; };
    window.addEventListener('scroll', keep, { passive: true });
    return () => window.removeEventListener('scroll', keep);
  }, []);

  useLayoutEffect(() => {
    const was = prev.current;
    if (was === location) return;
    prev.current = location;
    const here = location.pathname + location.hash;
    url.current = here;
    const spot = spotOf(location.pathname, location.hash);
    const main = mainRef.current;

    /* 처음 열었을 때 */
    if (!was) {
      if (spot) {
        goSpot(spot);
        /* 글꼴이 늦게 뜨면 줄 높이가 달라지므로, 다 뜬 뒤 한 번 더 맞춥니다 */
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (prev.current === location) goSpot(spot); });
      }
      return;
    }
    /* 뉴스 분류처럼 화면을 그대로 두고 주소만 바꾼 경우 */
    if (navType === 'REPLACE' && location.state && location.state.keep) return;

    const back = navType === 'POP';
    /* 같은 화면 안에서 옮겨 갈 때 */
    if (!back && was.pathname === location.pathname) {
      if (spot) goSpot(spot, true); else scrollTop();
      return;
    }
    /* 새 화면 */
    main.classList.remove('cm-fade-in');
    void main.offsetWidth;
    main.classList.add('cm-fade-in');
    const h1 = main.querySelector('h1');
    if (h1) h1.focus({ preventScroll: true });
    const saved = seen.current[here];
    window.scrollTo(0, back ? saved || 0 : 0);
    if (spot && !(back && saved != null)) goSpot(spot);
  }, [location, navType, mainRef]);
}
