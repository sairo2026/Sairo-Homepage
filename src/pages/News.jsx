/* 뉴스 목록 ( /news, /news/company, /news/service ): 분류 단추를 누르면 남는 줄은 제자리에서 옮겨 가고 새 줄만 나타납니다. */
import { useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { SITE as S } from '../content.js';
import CM from '../lib/motion.js';
import { say } from '../lib/live.js';
import NewsRow from '../components/NewsRow.jsx';
import useTitle from '../hooks/useTitle.js';

const rowsOf = (k) => S.news.filter((n) => k === 'all' || n.kind === k);

export default function News({ kind }) {
  useTitle('뉴스');
  const navigate = useNavigate();
  const list = useRef(null);
  const old = useRef(null); /* 단추를 누르기 직전, 줄마다의 세로 위치 */
  const rows = rowsOf(kind);

  const pick = (k) => {
    if (k === kind) return;
    old.current = {};
    list.current.querySelectorAll('.news').forEach((r) => { old.current[r.dataset.id] = r.getBoundingClientRect().top; });
    /* 화면은 그대로 두고 주소만 바꿉니다 */
    navigate(k === 'all' ? '/news' : '/news/' + k, { replace: true, state: { keep: true } });
    say(S.kinds[k] + ' ' + rowsOf(k).length + '건');
  };

  /* 분류가 바뀐 뒤: 새 줄은 서서히 나타나고, 남은 줄은 옛 자리에서 새 자리로 옮겨 갑니다 */
  useLayoutEffect(() => {
    const was = old.current;
    old.current = null;
    if (!was) return;
    const mv = [];
    list.current.querySelectorAll('.news').forEach((r) => {
      const o = was[r.dataset.id];
      r.classList.remove('cm-fade-in');
      if (o == null) r.classList.add('cm-fade-in');
      else { const d = o - r.getBoundingClientRect().top; if (d) mv.push([r, d]); }
    });
    if (mv.length) {
      CM.animate({
        from: 1, to: 0, spring: CM.presets.snappy,
        onUpdate: (v) => mv.forEach((m) => { m[0].style.transform = v ? 'translate3d(0,' + (m[1] * v).toFixed(2) + 'px,0)' : ''; }),
      });
    }
  }, [kind]);

  return (
    <section>
      <div className="wrap" data-news={kind}>
        <h1 tabIndex={-1}>사이로 소식</h1>
        <div className="filter" role="group" aria-label="소식 분류">
          {Object.keys(S.kinds).map((x) => (
            <button type="button" className="chip chip-l cm-press" data-kind={x} aria-pressed={x === kind} key={x} onClick={() => pick(x)}>{S.kinds[x]}</button>
          ))}
        </div>
        <div className="news-list" ref={list}>
          {rows.length ? rows.map((n) => <NewsRow n={n} key={n.id} />) : (
            <div className="empty"><h2>아직 올라온 소식이 없습니다</h2><p>새 소식이 생기면 이곳에 올리겠습니다.</p></div>
          )}
        </div>
      </div>
    </section>
  );
}
