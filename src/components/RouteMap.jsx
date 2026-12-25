/* 나아가는 길: 가로 노선도. 공인중개 노선(사이로 → 내집마련 한 흐름, 중개사수는 갈라진 가지)과 건설 노선(그린도면).
   좁은 화면에서는 아래의 세로 목록(rlist)이 대신 보입니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import State from './State.jsx';

/* 노선 위의 역 하나 */
function Stop({ k, x, y, now, sub }) {
  return (
    <Link to={'/services/' + k} className={'rm-s' + (now ? ' is-now' : '')}>
      <circle cx={x} cy={y} r="11" />
      <text x={x} y={y + 40} className="rm-n">{S.services[k].name}</text>
      <text x={x} y={y + 64} className="rm-d">{sub}</text>
    </Link>
  );
}

/* 세로 목록의 한 줄 */
function Item({ k }) {
  const s = S.services[k];
  return <><Link to={'/services/' + k}>{s.name}</Link><State s={s} /><span>{s.kind}</span></>;
}

export default function RouteMap() {
  return (
    <div className="rmap">
      <svg viewBox="0 0 1200 400" role="img" aria-label="사이로가 넓혀 가는 길. 공인중개 노선에 사이로와 내집마련이 한 흐름으로 이어지고 중개사수가 가지로 갈라진다. 건설 노선에는 그린도면이 있다">
        <path className="rm-l rm-next" d="M60 240C130 240 130 170 200 170H1150" />
        <path className="rm-l" d="M60 240C130 240 130 170 200 170H560" />
        <path className="rm-l rm-next" d="M300 170C350 170 350 46 400 46H640" />
        <path className="rm-l rm-b rm-next" d="M60 240C130 240 130 310 200 310H640" />
        <circle className="rm-o" cx="60" cy="240" r="9" />
        <text x="212" y="152" className="rm-t">공인중개</text>
        <text x="212" y="292" className="rm-t rm-tb">건설</text>
        <text x="750" y="152" className="rm-f">중개사무소와 고객을 잇는 한 흐름</text>
        <Stop k="sairo" x={560} y={170} now sub="운영 중 · 공인중개사 업무 관리 SaaS" />
        <Stop k="naejip" x={940} y={170} sub="2027년 2월 공개 예정 · 대학생 집 구하기" />
        <Stop k="jungaesasu" x={560} y={46} sub="개발 중 · 신입 중개사 현장 교육" />
        <Stop k="greendrawing" x={560} y={310} sub="개발 중 · 조경 도면 3D 검토" />
        <text x="560" y="150" className="rm-now">지금 여기</text>
      </svg>
      <ul className="rlist">
        <li>
          <b>공인중개</b>
          <ul>
            {['sairo', 'naejip', 'jungaesasu'].map((k, i) => <li key={k} className={i === 0 ? 'is-now' : undefined}><Item k={k} /></li>)}
          </ul>
          <p>사이로와 내집마련은 한 흐름으로 이어지고, 중개사수는 같은 틀 안에서 따로 갑니다.</p>
        </li>
        <li>
          <b>건설</b>
          <ul>
            <li><Item k="greendrawing" /></li>
          </ul>
        </li>
      </ul>
    </div>
  );
}
