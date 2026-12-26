/* 회사 소개의 브랜드 철학: 흩어진 대상을 발견하고, 기술로 잇고, 문제를 해결하는 세 장면(발견 → 연결 → 해결).
   잇는 대상은 둘로 한정하지 않습니다. 글은 content.js의 idea */
import { SITE as S } from '../content.js';

const P = [[36, 44], [36, 136], [150, 24], [264, 44], [264, 136], [150, 156]]; /* 이어질 대상들 */
const C = [150, 90];                                                           /* 만나는 곳 */

function Scene({ step }) {
  return (
    <svg className={'idea-g is-' + step} viewBox="0 0 300 180" aria-hidden="true">
      {step > 0 && P.map(([x, y]) => <path key={x + '-' + y} d={`M${x} ${y}L${C[0]} ${C[1]}`} />)}
      {step > 0 && <circle className="idea-c" cx={C[0]} cy={C[1]} r={step === 1 ? 7 : 11} />}
      {P.map(([x, y]) => <circle key={x + '.' + y} cx={x} cy={y} r="8" />)}
    </svg>
  );
}

export default function Idea() {
  return (
    <section id="a-idea" className="idea">
      <div className="wrap">
        <p className="eyebrow">브랜드 철학</p>
        <h2>연결의 대상은 달라져도, 연결을 통해 <br className="br-w" />더 나은 변화를 만든다는 철학은 변하지 않습니다</h2>
        <p className="lead-p">연결이 필요한 대상은 둘일 수도, 여럿일 수도 있습니다. 사이로는 그 사이에 존재하는 불편함과 비효율을 발견하고, 기술을 통해 이를 해결합니다.</p>
        <ol className="do3">
          {S.idea.map((x, i) => (
            <li className="idea-i" key={x[0]}><Scene step={i} /><h3>{x[0]}</h3><p>{x[1]}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
