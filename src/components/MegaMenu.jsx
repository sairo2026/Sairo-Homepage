/* 펼침 메뉴의 내용. 상단 메뉴 네 개(회사 소개 · 서비스 · 구성원 · 뉴스)마다 칸과 오른쪽 그림을 정합니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { asset } from '../lib/paths.js';
import State from './State.jsx';

const AT = ['dev', 'plan', 'design']; /* 구성원 순서대로 /people#dev … */

/* 메뉴마다 { cols: 칸들, arts: 오른쪽 그림들 }
   칸 = { t: 제목, to: 제목 주소, tag: 제목 옆 표시, list: [글, 주소]들, note: 목록 아래 글, art: 올리면 보일 그림 번호 }
   그림 = { img 또는 ph(그림 대신 글자 판), cap: 설명, to: 주소 } */
const newsOf = (k) => S.news.filter((n) => n.kind === k).slice(0, 3).map((n) => [n.title, '/news/' + n.id]);

const MEGA = {
  about: () => ({
    cols: [
      { t: '이름과 목적', to: '/about#goal', list: [['그 사이를 잇습니다', '/about#goal'], ['지금 잇고 있는 사이', '/about#pairs'], ['일하는 방식', '/about#way']] },
      { t: '걸어온 길', to: '/about#history', list: [['지금까지 온 곳', '/about#history'], ['나아가는 길', '/about#path'], ['일하는 기준', '/about#rule']] },
      { t: '회사 정보', to: '/about#info', list: [['사업자 정보', '/about#info'], ['문의하기', '/contact']] },
    ],
    arts: [{ img: 'news/office.jpg', cap: <>중개사무소에서<br />시작한 팀</>, to: '/about#way' }],
  }),
  services: () => ({
    cols: S.order.map((k, i) => {
      const s = S.services[k];
      return { t: s.name, to: '/services/' + k, tag: <State s={s} />, list: s.can.map((c) => [c[0], '/services#' + k]), art: i };
    }),
    arts: S.order.map((k) => {
      const v = S.services[k], x = v.shots[0];
      return typeof x === 'string' ? { ph: v, cap: v.kind, to: '/services/' + k } : { img: x.src, cap: v.kind, to: '/services/' + k };
    }),
  }),
  people: () => ({
    cols: S.people.map((p, i) => ({ t: p.name, to: '/people#' + AT[i], list: [[p.role, '/people#' + AT[i]]], note: p.part }))
      .concat({ t: '함께 한 일', to: '/people#steps', list: [['9월부터 12월까지', '/people#steps']] }),
    arts: [{ img: 'news/office.jpg', cap: <>중개사무소에서<br />듣고 만듭니다</>, to: '/people' }],
  }),
  news: () => {
    const n = S.news[0];
    return {
      cols: [
        { t: '회사 소식', to: '/news/company', list: newsOf('company') },
        { t: '서비스 소식', to: '/news/service', list: newsOf('service') },
      ],
      arts: [{ img: n.pic.src, cap: n.title, to: '/news/' + n.id }],
    };
  },
};

/* on: 지금 펼친 메뉴 이름, art: 보이는 그림 번호, onArt: 칸에 올렸을 때 그림을 바꾸는 함수 */
export default function MegaMenu({ on, art, onArt }) {
  return S.nav.map((n) => {
    const m = MEGA[n[0]](), shown = on === n[0];
    return (
      <div className={'mg' + (shown ? ' is-on' : '')} data-mega={n[0]} role="group" aria-label={n[1] + ' 메뉴'} inert={!shown} key={n[0]}>
        <div className="wrap">
          <div className="mg-cols">
            {m.cols.map((c) => (
              <div className="mg-col" data-art={c.art} key={c.t}
                onPointerEnter={c.art == null ? undefined : () => onArt(c.art)}
                onFocus={c.art == null ? undefined : () => onArt(c.art)}>
                <h2><Link to={c.to}>{c.t}</Link>{c.tag}</h2>
                <ul>{c.list.map((x, i) => <li key={i}><Link to={x[1]}>{x[0]}</Link></li>)}</ul>
                {c.note && <p>{c.note}</p>}
              </div>
            ))}
          </div>
          <div className="mg-arts">
            {m.arts.map((a, i) => (
              <Link className={'mg-art' + (shown && i === art ? ' is-on' : '')} to={a.to} inert={i !== art} key={i}>
                {a.ph ? <span className="mg-ph"><b>{a.ph.name}</b><small>{a.ph.state}</small></span> : <img src={asset(a.img)} alt="" />}
                <span>{a.cap}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  });
}
