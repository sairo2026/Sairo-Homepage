/* 회사 소개 ( /about ): 목표 → 출발점 → 현장에서 들은 것 → 지금까지 온 곳 → 나아가는 길 → 일하는 기준 → 기술 → 회사 정보.
   구역마다 id가 있어 /about#path 처럼 바로 갈 수 있습니다(이름표는 lib/paths.js). */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { asset } from '../lib/paths.js';
import { TextLink } from '../components/Go.jsx';
import { Chevron } from '../components/Icons.jsx';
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
          <h1 tabIndex={-1}>공인중개사와 손님이<br />서로 편해지는 방법을 만듭니다</h1>
          <p className="ab-lead">사이로는 중개 현장에서 불편한 점을 듣고, 그것을 기술로 직접 만드는 회사입니다. 공간과 사람, 그 사이를 잇는 일을 중개사무소에서 시작했습니다.</p>
        </div>
      </section>

      <section className="tight" id="a-story">
        <div className="wrap ab-g">
          <figure className="ab-ph">
            <span className="pic"><img src="/news/office.jpg" alt="중개사무소 책상에서 노트북으로 사이로를 보는 모습" width="1120" height="630" /></span>
            <figcaption>2026년 9월 중개사무소 방문 당시</figcaption>
          </figure>
          <div className="lead">
            <p className="eyebrow">출발점</p>
            <h2>취소 전화 한 통에서 시작했습니다</h2>
            <p>2026년 여름, 저희는 가까운 공인중개사 한 분이 일하는 모습을 지켜봤습니다. 손님의 방문이 당일에 취소되자 여러 사람에게 한참 동안 다시 전화를 돌려야 했습니다. 매물과 손님, 계약 일정은 엑셀과 달력에 손으로 적고 계셨습니다.</p>
            <p>집을 보여 주는 일보다 약속을 맞추는 일이 더 길었습니다. 그 시간을 줄이는 일이 사이로의 첫걸음이었습니다.</p>
          </div>
        </div>
      </section>

      <section className="tint" id="a-heard">
        <div className="wrap">
          <div className="heard-t">
            <div>
              <p className="eyebrow">현장에서 들은 것</p>
              <h2>찾아간 사무소마다<br />같은 이야기가 나왔습니다</h2>
              <p className="lead-p">만든 것을 들고 가서 함께 써 보고, 막히는 곳을 그 자리에서 듣습니다.</p>
            </div>
            <figure className="ab-ph">
              <span className="pic"><img src="/img/field-test.jpg" alt="책상 위 노트북과 휴대전화에 사이로 화면이 떠 있는 모습" width="1179" height="943" loading="lazy" /></span>
              <figcaption>2026년 9월 27일 노트북과 휴대전화로 사이로를 확인하는 모습</figcaption>
            </figure>
          </div>
          <div className="do3">
            {S.heard.map((h, i) => (
              <article className="card do" key={h[0]}><span className="num">0{i + 1}</span><h3>{h[0]}</h3><p>{h[1]}</p></article>
            ))}
          </div>
          <p className="heard-n">들은 이야기는 다음에 고칠 일의 순서가 됩니다. <TextLink a={['사이로 자세히 보기', '#/services/sairo']} /></p>
        </div>
      </section>

      <section id="a-history">
        <div className="wrap">
          <p className="eyebrow">지금까지 온 곳</p>
          <h2>현장에서 확인하며 왔습니다</h2>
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
          <h2>공인중개에서 건설까지,<br />두 갈래로 넓혀 갑니다</h2>
          <p className="lead-p">사이로와 내집마련은 한 흐름으로 이어지고, 중개사수는 같은 공인중개 안에서 갈라집니다. 그린도면은 건설 쪽의 첫걸음입니다.</p>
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
