/* 서비스 상세 ( /services/sairo 등 ): 소개와 첫 화면, 누구를 위한 것인지, 기능 세 가지, 지금 상태, 다른 서비스.
   화면(shots)이 기능 수만큼 있으면 기능마다 화면을 옆에 놓고, 모자라면 글만 세 칸으로 놓습니다. */
import { SITE as S } from '../content.js';
import { Btn, TextLink } from '../components/Go.jsx';
import State from '../components/State.jsx';
import View from '../components/View.jsx';
import Lines from '../components/Lines.jsx';
import useTitle from '../hooks/useTitle.js';

export default function ServiceDetail({ slug }) {
  const s = S.services[slug];
  useTitle(s.name);
  const off = s.shots.length - s.can.length, all = off >= 0;
  return (
    <>
      <section className="sub">
        <div className="wrap svc svc-top">
          <div>
            <p className="eyebrow">{s.kind}</p>
            <p className="name"><span>{s.name}</span><State s={s} /></p>
            <h1 tabIndex={-1}><Lines text={s.title} /></h1>
            <p>{s.body}</p>
            <div className="acts">
              <Btn a={s.main} kind="main" />
              {s.sub && <TextLink a={s.sub} />}
            </div>
          </div>
          <div className="svc-v"><View k={slug} n={0} /></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="eyebrow">누구를 위한 서비스인가요</p>
          <h2>{s.who}</h2>
          {all ? (
            <div className="feat-rows">
              {s.can.map((c, n) => (
                <div className={'feat-row' + (n % 2 ? ' is-flip' : '')} key={c[0]}>
                  <div className="feat-t"><span className="num">0{n + 1}</span><h3>{c[0]}</h3><p>{c[1]}</p></div>
                  <div className="feat-v"><View k={slug} n={n + off} /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="cans">
              {s.can.map((c, n) => <div key={c[0]}><span className="num">0{n + 1}</span><h3>{c[0]}</h3><p>{c[1]}</p></div>)}
            </div>
          )}
          <p className="now">{s.now}</p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2>다른 서비스</h2>
          <div className="cans">
            {S.order.filter((x) => x !== slug).map((x) => {
              const o = S.services[x];
              return (
                <div className="next" key={x}>
                  <p className="eyebrow">{o.kind}</p>
                  <h3>{o.name}</h3>
                  <p>{o.line}</p>
                  <TextLink a={['자세히 보기', '#/services/' + x]} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
