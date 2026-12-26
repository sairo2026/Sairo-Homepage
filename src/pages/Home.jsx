/* 첫 화면 ( / ): 회사 한 줄 소개와 잇는 그림(LinkMap), 서비스 카드, 소식.
   숫자와 걸어온 길은 회사 소개(/about)에만 둡니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { Btn, TextLink } from '../components/Go.jsx';
import Logo from '../components/Logo.jsx';
import State from '../components/State.jsx';
import View from '../components/View.jsx';
import LinkMap, { Between } from '../components/LinkMap.jsx';
import Pic from '../components/Pic.jsx';
import Cta from '../components/Cta.jsx';
import { findNews } from '../lib/paths.js';
import useTitle from '../hooks/useTitle.js';

export default function Home() {
  useTitle('사이로');
  const n0 = findNews(S.featured) || S.news[0];
  return (
    <>
      {/* 맨 위: 소개와 서비스 색인 */}
      <section className="hero3 solo">
        <div className="wrap hero-g">
          <div className="hero-tx">
            <p className="eyebrow">연결을 통해 문제를 해결하는 기술 기업</p>
            <h1 tabIndex={-1}>그 <span className="hl">사이</span>를 잇고,<br />더 나은 변화를 만듭니다.</h1>
            <p>사이로는 필요한 연결이 이루어지지 않아 생기는 불편과 비효율을 발견하고, 이를 기술로 해결합니다. 연결된 모두가 더 편리하게 일하고 생활할 수 있도록 돕습니다.</p>
            <div className="acts">
              <Btn a={['서비스 보기', '#/services']} kind="white" />
              <Link className="link link-w" to="/about">회사 소개</Link>
            </div>
          </div>
          <LinkMap draw />
        </div>
      </section>

      {/* 서비스 카드: 누구와 누구 사이인지가 먼저 보입니다 */}
      <section className="after-idx flat">
        <div className="wrap">
          <div className="row-h">
            <div><h2><span className="hl">더 나은 연결</span>을 만드는 서비스</h2><p className="lead-p">서로 다른 분야에서 발견한 문제를 새로운 서비스와 기술로 해결합니다.</p></div>
            <TextLink a={['서비스 모두 보기', '#/services']} />
          </div>
          <div className="svc2">
            {S.order.map((k) => {
              const s = S.services[k];
              return (
                <article className="card svc2-i" key={k}>
                  <Link className="svc2-v" to={'/services/' + k} tabIndex={-1} aria-label={s.name + ' 화면 보기'}><View k={k} n={0} /></Link>
                  <div className="svc2-t">
                    <p className="name"><Link to={'/services/' + k}><Logo k={k} /></Link><State s={s} /></p>
                    <Between k={k} className="is-bare" />
                    <p className="eyebrow">{s.kind}</p>
                    <h3>{s.title.replace('<br>', ' ')}</h3>
                    <p>{s.line}</p>
                    <p className="aud"><b>대상</b>{s.aud}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 소식: 가장 새 글과 최근 소식 */}
      <section className="board">
        <h2>사이로 소식</h2>
        <div className="board-line">
          <div className="wrap board-grid board-2">
            <div className="bd-main">
              <Link to={'/news/' + n0.id}>
                <Pic c={n0.pic} />
                <span className="n-top"><span className="n-kind">{S.kinds[n0.kind]}</span><time>{n0.date}</time></span>
                <h3>{n0.title}</h3>
                <p>{n0.body[0]}</p>
              </Link>
            </div>
            <div className="bd-list">
              <div className="row-h"><h3>최근 소식</h3><TextLink a={['모두 보기', '#/news']} /></div>
              {S.news.filter((n) => n !== n0).map((n) => (
                <Link className="bd-row" to={'/news/' + n.id} key={n.id}>
                  <span className="n-kind">{S.kinds[n.kind]}</span><b>{n.title}</b><time>{n.date}</time>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
