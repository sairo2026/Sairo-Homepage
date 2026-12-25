/* 사이로 예시: 시간을 고르면 오늘 방문이 3곳에서 4곳이 됩니다. '바꾸기'로 되돌립니다. 이름과 시간은 예시입니다. */
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { OkIcon } from '../Icons.jsx';
import { say } from '../../lib/live.js';

const VISITS = [['10:30', '햇살빌라 302호', '월세 · 고객 1명'], ['11:20', '나무하우스 201호', '전세 · 고객 2명'], ['14:00', '언덕원룸 503호', '월세 · 고객 1명']];
const TIMES = ['15:00', '15:30', '16:00'];

/* 방금 보이게 된 칸이 옆에서 들어오게 */
function enter(el) {
  el.classList.remove('cm-panel-in');
  void el.offsetWidth;
  el.classList.add('cm-panel-in');
}

export default function DemoVisit() {
  const [time, setTime] = useState('');
  const pick = useRef(null), done = useRef(null);

  const choose = (t) => {
    flushSync(() => setTime(t));
    enter(done.current);
    done.current.querySelector('.slot-undo').focus({ preventScroll: true });
    say(t + ' 푸른빌라 401호 방문을 잡았습니다. 오늘 방문 4곳');
  };
  const undo = () => {
    flushSync(() => setTime(''));
    enter(pick.current);
    pick.current.querySelector('[data-time]').focus({ preventScroll: true });
    say('시간을 다시 골라 주세요');
  };

  return (
    <div className="card-demo" data-demo="visit">
      <div className="cd-head"><b>오늘 방문</b><span className="cd-count">{time ? '4곳' : '3곳'}</span></div>
      {VISITS.map((r) => (
        <div className="visit" key={r[0]}><time>{r[0]}</time><p><b>{r[1]}</b><span>{r[2]}</span></p><OkIcon /></div>
      ))}
      <div className="slot">
        <div className="slot-pick" role="group" aria-label="한 곳 더 약속 잡기" hidden={!!time} ref={pick}>
          <span>한 곳 더</span>
          {TIMES.map((t) => <button type="button" className="chip cm-press" data-time={t} key={t} onClick={() => choose(t)}>{t}</button>)}
        </div>
        <div className="visit slot-done" hidden={!time} ref={done}>
          <time>{time}</time>
          <p><b>푸른빌라 401호</b><span>월세 · 고객 1명</span></p>
          <button type="button" className="link slot-undo" onClick={undo}>바꾸기</button>
        </div>
      </div>
    </div>
  );
}
