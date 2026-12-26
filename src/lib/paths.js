/* 주소 규칙. 어떤 주소가 어느 메뉴에 속하는지, 주소 뒤 #이름이 화면의 어느 구역인지 정합니다. */
import { SITE as S } from '../content.js';

const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/* content.js에 적힌 '#/contact/adopt' 같은 주소를 '/contact/adopt'로 바꿉니다 */
export const toPath = (h) => h.replace(/^#/, '');

/* content.js에 적힌 'img/a.jpg' 같은 그림 주소를 어느 화면에서나 열리게 '/img/a.jpg'로 바꿉니다 */
export const asset = (src) => '/' + src;

export const isService = (k) => own(S.services, k || '');
export const isKind = (k) => own(S.kinds, k || '');
export const isAsk = (k) => own(S.ask, k || '');
export const findNews = (id) => S.news.find((n) => n.id === id);

/* 주소 뒤에 붙는 #이름 → 화면 안의 구역. 예: /about#path, /people#steps, /services#sairo */
const SPOT = {
  about: { goal: '#a-goal', mission: '#a-mission', pairs: '#a-goal', way: '#a-way', heard: '#a-way', path: '#a-history', story: '#a-way', rule: '#a-rule', history: '#a-history', tech: '#a-history', idea: '#a-idea', skill: '#a-skill', partner: '#a-partner', info: '#a-info' },
  people: { dev: '#p-0', plan: '#p-1', design: '#p-2' },
};

const parts = (pathname) => pathname.split('/').filter(Boolean);

export function spotOf(pathname, hash) {
  const p = parts(pathname);
  let k = hash.replace(/^#/, '');
  try { k = decodeURIComponent(k); } catch { /* 그대로 씀 */ }
  if (p.length !== 1 || !k) return null;
  if (own(SPOT, p[0]) && own(SPOT[p[0]], k)) return SPOT[p[0]][k];
  if (p[0] === 'services' && isService(k)) return '#sv-' + k;
  return null;
}

/* 지금 주소가 속한 메뉴. 첫 화면은 '', 없는 주소는 null */
export function routeKey(pathname) {
  const p = parts(pathname), a = p[0], b = p[1];
  if (!p.length) return '';
  if (p.length > 2) return null;
  if (a === 'about' || a === 'people') return b ? null : a;
  if (a === 'services') return !b || isService(b) ? a : null;
  if (a === 'news') return !b || isKind(b) || findNews(b) ? a : null;
  if (a === 'contact') return !b || isAsk(b) ? a : null;
  return null;
}
