/* 구성원 ( /people ): 세 사람을 삼각형 꼭짓점에 놓고, 아래에 전문 분야, 약력 한 줄과 지금까지 이룬 것을 보여 줍니다.
   본인이 쓴 한 문장(content.js people의 word)은 값이 있을 때만 보입니다. */
import { SITE as S } from '../content.js';
import Cta from '../components/Cta.jsx';
import useTitle from '../hooks/useTitle.js';

const POS = ['top', 'left', 'right']; /* 삼각형에서의 자리 */

export default function People() {
  useTitle('구성원');
  return (
    <>
      <section className="pp-top">
        <div className="wrap">
          <p className="eyebrow">구성원</p>
          <h1 tabIndex={-1}>세 사람이 함께 만듭니다</h1>
          <p className="lead-p">각자의 전문 분야를 바탕으로, 일의 경계를 넘어 함께 풉니다.</p>
          <div className="tri">
            {/* 세 사람을 잇는 선. 이름 칸이 선 끝을 덮습니다 */}
            <svg viewBox="0 0 600 440" aria-hidden="true" preserveAspectRatio="none">
              <path d="M300 40 560 440H40Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul>
              {S.people.map((p, i) => <li className={'tri-n tri-' + POS[i]} id={'p-' + i} key={p.name}><b>{p.name}</b><span>{p.title}</span></li>)}
            </ul>
          </div>
          <ul className="bios">
            {S.people.map((p) => <li key={p.name}><b>{p.name}</b><em>{p.skills.join(' · ')}</em><span>{p.bio}</span>{p.word && <q>{p.word}</q>}</li>)}
          </ul>
        </div>
      </section>

      <section className="tint" id="p-steps">
        <div className="wrap">
          <h2>지금까지 이룬 것</h2>
          <ol className="steps">
            {S.steps.map((s) => <li key={s[1]} className={s[3] || undefined}><b>{s[0]}</b><h3>{s[1]}</h3><p>{s[2]}</p></li>)}
          </ol>
        </div>
      </section>
      <Cta />
    </>
  );
}
