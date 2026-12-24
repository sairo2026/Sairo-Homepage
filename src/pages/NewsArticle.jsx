/* 뉴스 글 ( /news/svc-award 등 ): 사진과 본문, 관련 페이지(바깥 기사), 이어지는 단추, 다른 소식 두 건. */
import { SITE as S } from '../content.js';
import { asset } from '../lib/paths.js';
import { Btn, TextLink } from '../components/Go.jsx';
import Pic from '../components/Pic.jsx';
import NewsRow from '../components/NewsRow.jsx';
import useTitle from '../hooks/useTitle.js';

/* 관련 페이지: 바깥 사이트라 새 창으로 엽니다 */
function Press({ list }) {
  return (
    <div className="press">
      <h2 className="h3">관련 페이지</h2>
      {list.map((p) => (
        <a className="press-i" href={p.url} target="_blank" rel="noopener" key={p.url}>
          <img src={asset(p.src)} alt="" width="480" height="270" />
          <span>
            <small>{p.kind} · {p.from} · {p.date}</small>
            <b>{p.title}</b>
            <span className="cm-visually-hidden">새 창에서 열림</span>
          </span>
        </a>
      ))}
    </div>
  );
}

export default function NewsArticle({ post: n }) {
  useTitle(n.title);
  return (
    <>
      <section>
        <article className="wrap two post">
          <div>
            <p className="meta"><span className="n-kind">{S.kinds[n.kind]}</span><time>{n.date}</time></p>
            <figure>
              <Pic c={n.pic} alt />
              {n.pic.cap && <figcaption>{n.pic.cap}<span>사진 {n.pic.by}</span></figcaption>}
            </figure>
          </div>
          <div>
            <h1 tabIndex={-1}>{n.title}</h1>
            <div className="lead">{n.body.map((b, i) => <p key={i}>{b}</p>)}</div>
            {n.press && <Press list={n.press} />}
            {n.link && <div className="acts"><Btn a={n.link} kind="line" /></div>}
          </div>
        </article>
      </section>

      <section className="tight">
        <div className="wrap">
          <div className="row-h"><h2>다른 소식</h2><TextLink a={['모두 보기', '#/news']} /></div>
          <div className="news-list">
            {S.news.filter((x) => x !== n).slice(0, 2).map((x) => <NewsRow n={x} key={x.id} />)}
          </div>
        </div>
      </section>
    </>
  );
}
