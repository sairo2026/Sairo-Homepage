/* 회사 소개 ( /about ): 정체성 → 미션과 비전 → 기업 철학 → 핵심 가치 → 사업 발굴 및 제품화 → 핵심 역량 → 연혁 → 협력 분야 → 회사 개요.
   회사 이야기만 둡니다. 서비스마다 다른 배경과 검증 과정은 서비스 상세에 있습니다(2026-12-25).
   구역마다 id가 있어 /about#path 처럼 바로 갈 수 있습니다(이름표는 lib/paths.js). */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { asset, findNews } from '../lib/paths.js';
import { TextLink } from '../components/Go.jsx';
import { Chevron } from '../components/Icons.jsx';
import Idea from '../components/Idea.jsx';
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
  const a = (findNews(S.featured) || S.news[0]).pic; /* 수상 사진 */
  return (
    <>
      <section className="ab-top" id="a-goal">
        <div className="wrap">
          <p className="eyebrow">회사 소개</p>
          <div className="ab-hero">
            <h1 tabIndex={-1}>그 <span className="hl">사이</span>를<br />잇습니다</h1>
            <div>
              <p className="ab-lead">사이로는 '사이'에서 온 이름입니다. 서로 연결되어야 할 대상 사이에는 아직 해결되지 않은 불편과 비효율이 있습니다.</p>
              <p className="ab-lead">사이로는 그 사이의 문제를 발견하고, 기술로 필요한 연결을 만들기 위해 시작했습니다.</p>
            </div>
          </div>
          <div className="mv" id="a-mission">
            {[['미션', S.mission], ['비전', S.vision]].map(([t, m]) => (
              <article className="mv-c" key={t}>
                <p className="eyebrow">{t}</p>
                <h2>{m[0]}</h2>
                <p>{m[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Idea />

      <section className="brand" id="a-rule">
        <div className="wrap">
          <h2>핵심 가치</h2>
          <ul className="vals">
            {S.values.map((v) => <li key={v[0]}><h3>{v[0]}</h3><p>{v[1]}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="tint" id="a-way">
        <div className="wrap">
          <p className="eyebrow">사업 발굴 및 제품화</p>
          <h2>문제를 발견하고, 해결책을 만들고,<br />현장에서 검증합니다</h2>
          <div className="do3">
            {S.ways.map((h, i) => (
              <article className="card do" key={h[0]}><span className="num">0{i + 1}</span><h3>{h[0]}</h3><p>{h[1]}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="a-skill">
        <div className="wrap">
          <p className="eyebrow">핵심 역량</p>
          <h2>문제 발견부터 제품 운영까지,<br />하나로 연결되는 전문 역량</h2>
          <p className="lead-p">사업 기획, 제품 설계, 기술 개발, 검증과 운영을 연결해 실제로 쓰이는 제품과 서비스를 만듭니다.</p>
          <ul className="caps">
            {S.skills.map((x) => <li key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="tint" id="a-history">
        <div className="wrap">
          <p className="eyebrow">연혁</p>
          <h2>현장 검증에서 제품 출시와<br />기술 성과까지</h2>
          <div className="two ab-h">
            <figure className="ab-aw">
              <span className="pic"><img src={asset(a.src)} alt={a.alt} width="1280" height="720" loading="lazy" /></span>
              <figcaption>2026년 12월 11일 해커톤 시상식</figcaption>
            </figure>
            <History />
          </div>
        </div>
      </section>

      <section id="a-partner">
        <div className="wrap">
          <p className="eyebrow">협력 분야</p>
          <h2>함께 문제를 찾고,<br />새로운 사업으로 만듭니다</h2>
          <p className="lead-p">기업, 대학, 연구기관의 경험과 사이로의 기술을 연결합니다.</p>
          <ul className="caps is-4">
            {S.partners.map((x) => <li key={x[0]}><h3>{x[0]}</h3>{x[1].map((y) => <p key={y}>{y}</p>)}</li>)}
          </ul>
        </div>
      </section>

      <section className="sub" id="a-info">
        <div className="wrap two">
          <div>
            <p className="eyebrow">회사 개요</p>
            <h2>연결이 필요한 곳에서 새로운 가치를 만드는 기술 기업입니다</h2>
            {S.about.map((x) => <p className="info-t" key={x}>{x}</p>)}
            <p className="info-l"><TextLink a={['만드는 서비스 보기', '#/services']} /><TextLink a={['구성원 보기', '#/people']} /></p></div>
          <dl className="info">
            {S.info.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[1]}</dd></div>)}
          </dl>
        </div>
      </section>
      <Cta />
    </>
  );
}
