/* 구성원 ( /people ): 세 사람을 삼각형 꼭짓점에 놓고, 아래에 전문 분야와 약력 한 줄을 보여 줍니다. 이룬 것은 회사 소개 연혁에 있습니다.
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
          <h1 tabIndex={-1}>서로 다른 전문성,<br />하나의 목표</h1>
          <p className="lead-p">각자의 전문성을 바탕으로 함께 문제를 발견하고, 더 나은 해결책을 만들어 갑니다.</p>
          <div className="tri">
            {/* 세 사람을 잇는 선. 이름 칸이 선 끝을 덮습니다 */}
            <svg viewBox="0 0 600 440" aria-hidden="true" preserveAspectRatio="none">
              <path d="M300 40 560 440H40Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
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
      <Cta />
    </>
  );
}
