/* 스크롤하면 카드와 줄이 아래에서 올라오며 나타납니다. 움직임 줄이기를 켠 기기에서는 하지 않습니다. */
import { useLayoutEffect } from 'react';
import CM from '../lib/motion.js';
import { onFrame, clamp } from '../lib/scroll.js';

const TARGETS = '.card, .hist li, .steps li, .press-i, .row-h';

export default function useScrollRise(rootRef, pageKey) {
  useLayoutEffect(() => {
    if (CM.reduced()) return undefined;
    const offs = [];
    rootRef.current.querySelectorAll(TARGETS).forEach((el) => {
      let done = false, y = 0;
      el.classList.add('rise');
      /* 키보드로 들어오면 바로 다 보이게 */
      const show = () => { done = true; el.style.opacity = ''; el.style.transform = ''; };
      el.addEventListener('focusin', show);
      const draw = (vh) => {
        if (done) return;
        const top = el.getBoundingClientRect().top - y;
        const end = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
        const p = end ? 1 : clamp((vh - top) / (vh * 0.24));
        y = 56 * (1 - p);
        el.style.opacity = p.toFixed(3);
        el.style.transform = p < 1 ? 'translate3d(0,' + y.toFixed(1) + 'px,0)' : '';
        if (p === 1) done = true;
      };
      draw(window.innerHeight);
      const off = onFrame(draw);
      offs.push(() => { off(); el.removeEventListener('focusin', show); el.style.opacity = ''; el.style.transform = ''; });
    });
    return () => offs.forEach((fn) => fn());
  }, [rootRef, pageKey]);
}
