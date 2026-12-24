/* 첫 화면 ( / ): 회사 한 줄 소개와 사이로 화면, 네 서비스 색인, 노선도와 서비스 카드, 숫자 줄, 소식. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { Btn, TextLink } from '../components/Go.jsx';
import State from '../components/State.jsx';
import View from '../components/View.jsx';
import RouteMap from '../components/RouteMap.jsx';
import Facts from '../components/Facts.jsx';
import Pic from '../components/Pic.jsx';
import Cta from '../components/Cta.jsx';
import useTitle from '../hooks/useTitle.js';

export default function Home() {
  useTitle('사이로');
  const n0 = S.news[0];
  return (
    <>
      {/* 맨 위: 소개와 서비스 색인 */}
      <section className="hero3">
        <div className="wrap hero-g">
          <div className="hero-tx">
            <p className="eyebrow">부동산·공간 분야 소프트웨어 회사</p>
            <h1 tabIndex={-1}>공간과 사람,<br />그 <span className="hl">사이</span>를 잇습니다.</h1>
            <p>하나의 공간이 누군가의 집이 되기까지 많은 사람이 일합니다. 사이로는 그 사이에서 끊기는 일을 기술로 잇습니다.</p>
            <div className="acts">
              <Btn a={['서비스 보기', '#/services']} kind="white" />
              <Link className="link link-w" to="/about">회사 소개</Link>
            </div>
          </div>
          <View k="sairo" n={0} eager />
        </div>
        <div className="wrap">
          <ul className="idx" aria-label="사이로가 만드는 서비스">
            {S.order.map((k) => {
              const s = S.services[k];
              return (
                <li key={k}>
                  <Link to={'/services/' + k}>
                    <span className="idx-k">{s.kind}</span>
                    <span className="idx-n"><b>{s.name}</b><State s={s} /></span>
                    <span className="idx-l">{s.line}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 노선도와 서비스 카드 */}
      <section className="after-idx">
        <div className="wrap">
          <div className="row-h">
            <h2>공인중개에서 건설까지,<br /><span className="hl">네 가지 서비스</span>를 만듭니다</h2>
            <TextLink a={['서비스 모두 보기', '#/services']} />
          </div>
          <RouteMap />
          <div className="svc2">
            {S.order.map((k) => {
              const s = S.services[k];
              return (
                <article className="card svc2-i" key={k}>
                  <Link className="svc2-v" to={'/services/' + k} tabIndex={-1} aria-hidden="true"><View k={k} n={0} /></Link>
                  <div className="svc2-t">
                    <p className="eyebrow">{s.kind}</p>
                    <p className="name"><Link to={'/services/' + k}>{s.name}</Link><State s={s} /></p>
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

      {/* 남색 띠: 현장 확인과 숫자 줄 */}
      <section className="deep">
        <div className="wrap two">
          <h2><span className="hl">현장</span>에서<br />확인하며 왔습니다</h2>
          <div>
            <p>출시 전에는 중개사무소에서 시험판을 함께 써 보았고, 출시 뒤에도 사무소를 찾아가 이야기를 듣습니다. <TextLink a={['회사 소개 보기', '#/about']} /></p>
            <div className="tech">
              <h3>사이로만의 기술</h3>
              <p>특허 출원을 준비하고 있습니다. 자세한 내용은 출원 후 공개합니다.</p>
            </div>
          </div>
        </div>
        <div className="wrap"><Facts /></div>
      </section>

      {/* 소식: 가장 새 글, 최근 소식, 걸어온 길 */}
      <section className="board">
        <h2>사이로 소식</h2>
        <div className="board-line">
          <div className="wrap board-grid">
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
              {S.news.slice(1).map((n) => (
                <Link className="bd-row" to={'/news/' + n.id} key={n.id}>
                  <span className="n-kind">{S.kinds[n.kind]}</span><b>{n.title}</b><time>{n.date}</time>
                </Link>
              ))}
            </div>
            <div className="bd-hist">
              <div className="row-h"><h3>걸어온 길</h3><Link className="link" to="/about#history">회사 소개</Link></div>
              <ol>
                {S.history.slice(0, 4).map((h) => {
                  const d = h[0].split('.');
                  const x = <><span className="bd-date"><small>{d[0]}</small>{+d[1]}월</span><b>{h[1]}</b></>;
                  return <li key={h[1]}>{h[2] ? <Link to={'/news/' + h[2]}>{x}</Link> : <span>{x}</span>}</li>;
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
