/* 서비스 목록 ( /services ): 한눈에 보기 표와, 서비스마다 화면·기능 세 가지·대상. /services#sairo 처럼 한 서비스로 바로 갈 수 있습니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { Btn, TextLink } from '../components/Go.jsx';
import { OkIcon } from '../components/Icons.jsx';
import Logo from '../components/Logo.jsx';
import State from '../components/State.jsx';
import View from '../components/View.jsx';
import Lines from '../components/Lines.jsx';
import Cta from '../components/Cta.jsx';
import useTitle from '../hooks/useTitle.js';

export default function Services() {
  useTitle('서비스');
  return (
    <>
      <section className="sv-top">
        <div className="wrap">
          <h1 tabIndex={-1}>연결의 기술로, 분야마다<br />필요한 서비스를 만듭니다</h1>
          <p className="lead-p">서로 다른 분야에서 발견한 문제, 하나의 문제 해결 철학. 더 나은 연결을 통해 새로운 가치를 만드는 서비스를 개발합니다.</p>
          <table className="sv-table">
            <caption className="cm-visually-hidden">서비스 한눈에 보기</caption>
            <thead>
              <tr><th scope="col">서비스</th><th scope="col">무엇인가요</th><th scope="col">누구를 위한 것인가요</th><th scope="col">지금</th></tr>
            </thead>
            <tbody>
              {S.order.map((k) => {
                const s = S.services[k];
                return (
                  <tr key={k}>
                    <th scope="row"><Link to={'/services#' + k}><Logo k={k} /></Link><small>{s.biz}</small></th>
                    <td><b>{s.kind}</b><span>{s.line}</span></td>
                    <td>{s.aud}</td>
                    <td><State s={s} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {S.order.map((k, i) => {
        const s = S.services[k];
        return (
          <section className={'sv-row' + (i % 2 ? ' is-flip tint' : '')} id={'sv-' + k} aria-label={s.name} key={k}>
            <div className="wrap sv-g">
              <div className="sv-v"><View k={k} n={0} /></div>
              <div className="sv-t">
                <p className="name"><Link to={'/services/' + k}><Logo k={k} /></Link><State s={s} /></p>
                <p className="eyebrow">{s.kind}</p>
                <h2><Lines text={s.title} /></h2>
                <p>{s.body}</p>
                <ul className="feats">
                  {s.can.map((c) => <li key={c[0]}><OkIcon /><span><b>{c[0]}</b>{c[1]}</span></li>)}
                </ul>
                <p className="aud"><b>대상</b>{s.aud}</p>
                <div className="acts">
                  <Btn a={s.main} kind={i ? 'line' : 'main'} />
                  <TextLink a={['자세히 보기', '#/services/' + k]} />
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <Cta />
    </>
  );
}
