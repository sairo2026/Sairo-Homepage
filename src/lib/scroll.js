/* 스크롤할 때 할 일을 모아 두고 한 프레임에 한 번만 부릅니다. */
import CM from './motion.js';
import { wide } from './media.js';

const subs = new Set();
let tick = 0;

function run() {
  tick = 0;
  const vh = window.innerHeight;
  subs.forEach((fn) => fn(vh));
}
function ask() {
  if (!tick) tick = requestAnimationFrame(run);
}
window.addEventListener('scroll', ask, { passive: true });
window.addEventListener('resize', ask);

/* fn(화면 높이)을 등록하고, 등록을 푸는 함수를 돌려줍니다 */
export function onFrame(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}

export const clamp = (v) => Math.min(1, Math.max(0, v));

/* 맨 위로. 움직임 줄이기를 켠 기기에서는 바로 옮깁니다 */
export function scrollTop() {
  window.scrollTo({ top: 0, behavior: CM.reduced() ? 'auto' : 'smooth' });
}

/* 화면 안의 한 구역으로 옮기고 초점을 줍니다. sel은 '#a-path' 같은 선택자 */
export function goSpot(sel, smooth) {
  const el = document.querySelector('#main ' + sel);
  if (!el) return;
  el.setAttribute('tabindex', '-1');
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - (wide.matches ? 80 : 56),
    behavior: smooth && !CM.reduced() ? 'smooth' : 'auto',
  });
  el.focus({ preventScroll: true });
}
