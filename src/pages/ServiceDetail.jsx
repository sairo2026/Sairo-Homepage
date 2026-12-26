/* 서비스 상세 ( /services/sairo 등 ): 소개와 첫 화면, 누구를 위한 것인지, 기능 세 가지, 지금 상태, 다른 서비스.
   화면(shots)이 기능 수만큼 있으면 기능마다 화면을 옆에 놓고, 모자라면 글만 세 칸으로 놓습니다. */
import { SITE as S } from '../content.js';
import { Btn, TextLink } from '../components/Go.jsx';
import Logo from '../components/Logo.jsx';
import State from '../components/State.jsx';
import View from '../components/View.jsx';
import Lines from '../components/Lines.jsx';
import { Between } from '../components/LinkMap.jsx';
import useTitle from '../hooks/useTitle.js';

/* 사이로를 만든 이유: 취소 전화 이야기와 사무소에서 들은 이야기(사이로 상세에만 나옵니다) */
function SairoWhy() {
  return (
    <section className="tint" id="s-why">
      <div className="wrap">
        <div className="ab-g way-g">
          <figure className="ab-ph">
            <span className="pic"><img src="/img/field-test.jpg" alt="책상 위 노트북과 휴대전화에 사이로 화면이 떠 있는 모습" width="1179" height="943" loading="lazy" /></span>
            <figcaption>2026년 9월 27일 노트북과 휴대전화로 사이로를 확인하는 모습</figcaption>
          </figure>
          <div className="lead">
            <p className="eyebrow">만든 이유</p>
            <h2>취소 전화 한 통에서 시작했습니다</h2>
            <p>2026년 여름, 저희는 가까운 공인중개사 한 분이 일하는 모습을 지켜봤습니다. 고객의 방문이 당일에 취소되자 여러 사람에게 한참 동안 다시 전화를 돌려야 했습니다. 매물과 고객, 계약 일정은 엑셀과 달력에 손으로 적고 계셨습니다.</p>
            <p>집을 보여 주는 일보다 약속을 맞추는 일이 더 길었습니다. 그 시간을 줄이는 일이 사이로의 첫걸음이었습니다.</p>
          </div>
        </div>
        <h3 className="why-h">찾아간 사무소마다 같은 이야기가 나왔습니다</h3>
        <div className="do3">
          {S.heard.map((h, i) => (
            <article className="card do" key={h[0]}><span className="num">0{i + 1}</span><h3>{h[0]}</h3><p>{h[1]}</p></article>
          ))}
        </div>
        <p className="heard-n">{S.steps[0][2]} 들은 이야기는 다음에 고칠 일의 순서가 됩니다.</p>
      </div>
    </section>
  );
}

/* 그린도면: 2D→3D→2D 설계 흐름과, 해커톤에서 구현한 기능·개발 예정 기능 */
function GreenFlow({ s }) {
  return (
    <section className="tint" id="s-flow">
      <div className="wrap">
        <p className="eyebrow">설계 흐름</p>
        <h2>2D에서 3D로, 다시 2D로</h2>
        <ol className="do3">
          {s.steps.map((x, i) => <li className="card do" key={x[1]}><span className="num">0{i + 1} · {x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></li>)}
        </ol>
        <div className="two gf-two">
          {[['해커톤에서 구현한 기능', s.built], ['개발 예정 기능', s.plan]].map(([t, list]) => (
            <div key={t}><h3>{t}</h3><ul className="gf-l">{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ slug }) {
  const s = S.services[slug];
  useTitle(s.name);
  const off = s.shots.length - s.can.length, all = off >= 0;
  return (
    <>
      <section className="sub">
        <div className="wrap svc svc-top">
          <div>
            <p className="name"><Logo k={slug} /><State s={s} /></p>
            <Between k={slug} className="is-bare is-top" />
            <p className="eyebrow">{s.kind}</p>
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

      {slug === 'sairo' && <SairoWhy />}
      {s.steps && <GreenFlow s={s} />}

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
                  <h3><Logo k={x} /></h3>
                  <p className="eyebrow">{o.kind}</p>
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
