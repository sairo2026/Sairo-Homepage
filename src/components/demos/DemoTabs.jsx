/* 단추를 누르면 아래 목록이 바뀌는 예시. 중개사수의 '수업 고르기'(pick)와 사이로의 '매물과 고객'(book). 목록은 예시입니다. */
import { useState } from 'react';
import SwapPanel from './SwapPanel.jsx';
import { say } from '../../lib/live.js';

const SETS = {
  book: {
    title: '매물과 고객', start: 1, label: '보기', tabs: ['매물', '고객'],
    rows: [
      [['햇살빌라 302호', '월세 · 오늘 10:30 방문'], ['나무하우스 201호', '전세 · 오늘 11:20 방문'], ['언덕원룸 503호', '월세 · 오늘 14:00 방문']],
      [['김하늘 님', '월세 찾는 중 · 햇살빌라 302호'], ['박가을 님', '전세 찾는 중 · 나무하우스 201호'], ['이봄 님', '월세 찾는 중 · 언덕원룸 503호']],
    ],
  },
  pick: {
    title: '수업 고르기', label: '배우고 싶은 일', tabs: ['임장', '브리핑', '계약'],
    rows: [
      [['집을 둘러보는 순서', '현장 수업'], ['사진으로 남길 곳', '현장 수업']],
      [['고객에게 집 설명하기', '함께 연습'], ['자주 받는 질문', '함께 연습']],
      [['계약서 읽는 법', '사례로 배우기'], ['계약 당일의 순서', '사례로 배우기']],
    ],
  },
};

function DemoTabs({ set }) {
  const d = SETS[set];
  const [cur, setCur] = useState({ i: d.start || 0, dir: 0 });
  const pick = (i) => {
    if (i === cur.i) return;
    setCur({ i, dir: i > cur.i ? 1 : -1 });
    say(d.tabs[i]);
  };
  return (
    <div className="card-demo" data-demo="tabs" data-set={set}>
      <div className="cd-head"><b>{d.title}</b></div>
      <div className="tags" role="group" aria-label={d.label}>
        {d.tabs.map((x, i) => <button type="button" className="chip cm-press" data-r={i} aria-pressed={i === cur.i} key={x} onClick={() => pick(i)}>{x}</button>)}
      </div>
      <SwapPanel className="tab-body" id={cur.i} dir={cur.dir}>
        {d.rows[cur.i].map((x) => <div className="visit" key={x[0]}><p><b>{x[0]}</b><span>{x[1]}</span></p></div>)}
      </SwapPanel>
    </div>
  );
}

export function DemoPick() { return <DemoTabs set="pick" />; }
export function DemoBook() { return <DemoTabs set="book" />; }
