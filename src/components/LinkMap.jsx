/* 잇는 그림: 사람과 공간이 역이고, 서비스가 그 사이를 잇는 노선입니다.
   - LinkMap: 전체 그림. 공인중개사에서 고객(사이로), 대학생(내집마련), 신입 중개사(중개사수)로 세 노선이 뻗고,
     설계 정보와 실무자를 잇는 노선(그린도면)이 따로 있습니다. 노선을 누르면 그 서비스로 갑니다.
     tone="light"는 밝은 바탕용, plan은 아직 운영 전인 노선을 점선으로, draw는 처음 보일 때 선이 그려집니다.
   - LinkLine: 노선 하나만 뗀 작은 그림. 양 끝이 몇 갈래인지는 아래 FAN에 적습니다(한쪽이 여럿이면 여러 갈래). */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';

/* 전체 그림의 노선: 선 모양(d), 끝에서 갈라지는 선(ends), 이름 자리(at) */
const LINES = [
  { k: 'jungaesasu', d: 'M250 196H214C184 196 184 104 154 104H96', ends: [[96, 104, 52, 82], [96, 104, 52, 126]], at: [146, 62] },
  { k: 'naejip', d: 'M250 208H330C364 208 364 282 398 282H468', ends: [[468, 282, 520, 250], [468, 282, 528, 282], [468, 282, 520, 314]], at: [424, 244] },
  { k: 'sairo', d: 'M250 196H330C364 196 364 112 398 112H468', ends: [[468, 112, 520, 80], [468, 112, 528, 112], [468, 112, 520, 144]], at: [424, 72] },
  { k: 'greendrawing', d: 'M60 372H520', ends: [], at: [290, 334] },
];
/* 작은 그림에서 양 끝의 갈래 수 [왼쪽, 오른쪽] */
const FAN = { sairo: [1, 3], naejip: [3, 3], jungaesasu: [1, 2], greendrawing: [1, 1] };
/* 갈래 하나: 가운데 선에서 부드럽게 갈라져 끝 점(반지름 r)의 테두리에서 멈춥니다. 작은 그림(Fan)과 같은 모양 */
function branch(x1, y1, x2, y2, r) {
  const dir = x2 > x1 ? 1 : -1;
  const xe = x2 - dir * r;
  if (y1 === y2) return `M${x1} ${y1}H${xe}`;
  const h = (Math.abs(xe - x1) / 2) * dir;
  return `M${x1} ${y1}C${x1 + h} ${y1} ${xe - h} ${y2} ${xe} ${y2}`;
}

function pairOf(k) {
  return S.services[k].pair.split(/[와과] /); /* '공인중개사와 고객' → ['공인중개사', '고객'] */
}

const FY = { 1: [22], 2: [12, 32], 3: [7, 22, 37] };

/* 한쪽 끝: 가운데 선에서 부드럽게 갈라져 점으로 끝납니다. 크기를 늘리지 않고 그대로 그려 선 굵기와 점이 일정합니다 */
function Fan({ n, right }) {
  const d = FY[n].map((y) => (y === 22 ? 'M23 22H5' : `M23 22C14 22 14 ${y} 5 ${y}`)).join('');
  return (
    <svg className={'ll-f' + (right ? ' is-r' : '')} width="22" height="44" viewBox="0 0 22 44">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
      {FY[n].map((y) => <circle key={y} cx="5" cy={y} r="4" fill="currentColor" />)}
    </svg>
  );
}

export function LinkLine({ k }) {
  const [l, r] = FAN[k];
  return (
    <span className={'ll ll-' + k} aria-hidden="true">
      <Fan n={l} /><span className="ll-t" /><Fan n={r} right />
    </span>
  );
}

/* 누구와 누구 사이인지: 양쪽 이름과 그 사이의 노선 */
export function Between({ k, className = '' }) {
  const [a, b] = pairOf(k);
  return (
    <span className={'pair-x ' + className} role="img" aria-label={S.services[k].pair + ' 사이'}>
      <b>{a}</b><LinkLine k={k} /><b>{b}</b>
    </span>
  );
}

export default function LinkMap({ tone = 'dark', plan = false, draw = false }) {
  /* draw: 5초마다 선을 다시 그립니다. 살짝 사라졌다가(0.4초) 처음부터 그려집니다.
     마우스를 올린 노선만 진해지는 강조는 그려지는 동안에도 그대로 작동합니다.
     탭이 가려졌을 때와 움직임 줄이기 설정일 때는 건너뜁니다 */
  const box = useRef(null);
  const [turn, setTurn] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (!draw || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let t;
    const id = setInterval(() => {
      const el = box.current;
      if (!el || document.hidden) return;
      setOut(true);
      t = setTimeout(() => { setTurn((n) => n + 1); setOut(false); }, 400);
    }, 5000);
    return () => { clearInterval(id); clearTimeout(t); };
  }, [draw]);
  return (
    <figure ref={box} className={'lmap is-' + tone + (plan ? ' is-plan' : '') + (draw ? ' is-draw' : '') + (out ? ' is-out' : '')}>
      <svg viewBox="0 0 580 420" role="group" aria-label="사이로가 잇는 사이. 공인중개사와 고객을 사이로가, 공인중개사와 대학생을 내집마련이, 현직 중개사와 신입 중개사를 중개사수가, 설계 정보와 실무자를 그린도면이 잇는다">
        <g className="lm-lines" key={turn}>
        {LINES.map(({ k, d, ends, at }) => {
          const s = S.services[k];
          return (
            <Link to={'/services/' + k} className={'lm-l lm-' + k + (s.state === '운영 중' ? ' is-live' : '')} aria-label={s.name + ' ' + s.state + ', ' + s.pair + ' 사이'} key={k}>
              <path className="lm-hit" d={d} />
              <path className="lm-p lm-m" d={d} pathLength="1" />
              {ends.map(([x1, y1, x2, y2]) => <path className="lm-p lm-f" key={x2 + '-' + y2} d={branch(x1, y1, x2, y2, 6)} pathLength="1" />)}
              {ends.map(([, , x, y]) => <circle className="lm-e" key={x + '.' + y} cx={x} cy={y} r="6" />)}
              <text className="lm-n" x={at[0]} y={at[1]}>{s.name}</text>
              <text className="lm-s" x={at[0]} y={at[1] + 21}>{s.state}</text>
            </Link>
          );
        })}
        </g>
        <g className="lm-st">
          {/* 역마다 어느 노선의 역인지(st-노선) 적어, 노선을 가리키면 그 노선의 역만 남게 합니다 */}
          <circle className="st-sairo st-naejip st-jungaesasu" cx="250" cy="202" r="15" />
          <text className="st-sairo st-naejip st-jungaesasu" x="250" y="244">공인중개사</text>
          <text className="lm-r st-sairo" x="528" y="52">고객</text>
          <text className="lm-r st-naejip" x="528" y="346">대학생</text>
          <text className="lm-a st-jungaesasu" x="44" y="156">신입 중개사</text>
          <circle className="lm-g st-greendrawing" cx="52" cy="372" r="8" /><circle className="lm-g st-greendrawing" cx="528" cy="372" r="8" />
          <text className="lm-a st-greendrawing" x="44" y="404">설계 정보</text>
          <text className="lm-r st-greendrawing" x="536" y="404">실무자</text>
        </g>
      </svg>
    </figure>
  );
}
