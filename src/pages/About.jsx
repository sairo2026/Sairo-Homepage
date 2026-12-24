/* 회사 소개 ( /about ): 이름과 목적 → 지금 잇고 있는 사이 → 일하는 방식 → 지금까지 온 곳 → 나아가는 길 → 일하는 기준 → 기술 → 회사 정보.
   구역마다 id가 있어 /about#path 처럼 바로 갈 수 있습니다(이름표는 lib/paths.js). */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { asset } from '../lib/paths.js';
import { TextLink } from '../components/Go.jsx';
import { Chevron } from '../components/Icons.jsx';
import State from '../components/State.jsx';
import RouteMap from '../components/RouteMap.jsx';
import Facts from '../components/Facts.jsx';
import Cta from '../components/Cta.jsx';
import useTitle from '../hooks/useTitle.js';

/* 걸어온 길 목록. 뉴스 글이 있는 줄은 그 글로 이어집니다 */
function History() {
  return (
    <ol className="hist">
      {S.history.map((h) => {
        const a = <><time>{h[0]}</time><span>{h[1]}</span>{h[3] && <em>수상</em>}</>;
        return (
          <li className={h[3] ? 'is-award' : ''} key={h[1]}>
            {h[2] ? <Link to={'/news/' + h[2]}>{a}<Chevron /></Link> : <div>{a}</div>}
          </li>
        );
      })}
    </ol>
  );
}

export default function About() {
  useTitle('회사 소개');
  const a = S.news[0].pic; /* 수상 사진 */
  return (
    <>
      <section className="ab-top" id="a-goal">
        <div className="wrap">
          <p className="eyebrow">회사 소개</p>
          <div className="ab-hero">
            <h1 tabIndex={-1}>그 <span className="hl">사이</span>를<br />잇습니다</h1>
            <div>
              <p className="ab-lead">사이로는 '사이'에서 온 이름입니다. 서로 필요한데 아직 잘 이어지지 않은 둘을 찾고, 그 사이의 불편을 기술로 줄입니다.</p>
              <p className="ab-lead">잇는 것으로 끝내지 않습니다. 이어진 양쪽이 모두 전보다 편해져야 합니다.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tight" id="a-pairs">
        <div className="wrap">
          <h2>지금 잇고 있는 <span className="hl">사이</span></h2>
          <ul className="pairs">
            {S.order.map((k) => {
              const o = S.services[k];
              const [a, b] = o.pair.split(/[와과] /); /* '공인중개사와 손님' → 양쪽 낱말 */
              return (
                <li key={k}>
                  <Link className="pair" to={'/services/' + k}>
                    <span className="pair-x" role="img" aria-label={o.pair}>
                      <b>{a}</b><i /><b>{b}</b>
                    </span>
                    <span className="pair-n">{o.name}<State s={o} /></span>
                    <p>{o.pairLine || o.line}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="pairs-n">만드는 서비스는 달라도 시작과 목적은 같습니다.</p>
        </div>
      </section>

      <section className="tint" id="a-way">
        <div className="wrap">
          <div className="ab-g way-g">
            <figure className="ab-ph">
              <span className="pic"><img src="/news/office.jpg" alt="중개사무소 책상에서 노트북으로 사이로를 보는 모습" width="1120" height="630" loading="lazy" /></span>
              <figcaption>2026년 9월 중개사무소 방문 당시</figcaption>
            </figure>
            <div className="lead">
              <p className="eyebrow">일하는 방식</p>
              <h2>사이는 <span className="hl">현장</span>에서 찾습니다</h2>
              <p>시작은 2026년 여름, 가까운 공인중개사 한 분의 취소 전화였습니다. 손님의 방문이 당일에 취소되자 여러 사람에게 한참 동안 다시 전화를 돌려야 했습니다. 그 사이를 잇는 일이 첫 서비스 사이로가 되었습니다.</p>
            </div>
          </div>
          <div className="do3">
            {S.ways.map((h, i) => (
              <article className="card do" key={h[0]}><span className="num">0{i + 1}</span><h3>{h[0]}</h3><p>{h[1]}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="a-history">
        <div className="wrap">
          <p className="eyebrow">지금까지 온 곳</p>
          <h2><span className="hl">현장</span>에서 확인하며 왔습니다</h2>
          <Facts className="facts facts-l" />
          <div className="two ab-h">
            <figure className="ab-aw">
              <span className="pic"><img src={asset(a.src)} alt={a.alt} width="1280" height="720" loading="lazy" /></span>
              <figcaption>{a.cap}</figcaption>
            </figure>
            <History />
          </div>
        </div>
      </section>

      <section className="sub" id="a-path">
        <div className="wrap">
          <p className="eyebrow">나아가는 길</p>
          <h2><span className="hl">이을 사이</span>를 하나씩<br />늘려 갑니다</h2>
          <p className="lead-p">공인중개에서 시작해 건설로 넓혔습니다. 사이로와 내집마련은 한 흐름으로 이어지고, 중개사수는 같은 공인중개 안에서 갈라집니다. 그린도면은 건설 쪽의 첫걸음입니다.</p>
          <RouteMap />
        </div>
      </section>

      <section className="brand" id="a-rule">
        <div className="wrap">
          <p className="eyebrow">일하는 기준</p>
          <h2>기술의 실효성과 편리성을 지키고 있는가?</h2>
          <p>새 기능을 만들 때마다 이 질문을 먼저 합니다. 실제로 일이 줄어드는지, 처음 쓰는 분도 편한지 현장에서 확인합니다.</p>
        </div>
      </section>

      <section className="sub slim" id="a-tech">
        <div className="wrap two">
          <h2 className="h3">사이로만의 기술</h2>
          <p>특허 출원을 준비하고 있습니다. 자세한 내용은 출원 후 공개합니다.</p>
        </div>
      </section>

      <section id="a-info">
        <div className="wrap two">
          <div><h2>회사 정보</h2><TextLink a={['구성원 보기', '#/people']} /></div>
          <dl className="info">
            {S.info.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[1]}</dd></div>)}
          </dl>
        </div>
      </section>
      <Cta />
    </>
  );
}
