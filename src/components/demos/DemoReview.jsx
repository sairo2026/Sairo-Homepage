/* 내집마련 예시: 월세·전세에 따라 계약 후기가 바뀝니다. 후기는 예시로 쓴 글입니다. */
import { useState } from 'react';
import { OkIcon } from '../Icons.jsx';
import SwapPanel from './SwapPanel.jsx';
import { say } from '../../lib/live.js';

const KINDS = ['월세', '전세'];
const REVIEW = [
  ['등기부등본을 같이 보면서 하나씩 설명해 주셨어요. 약속한 시간에 방 3곳을 바로 볼 수 있었어요.', '네', '네'],
  ['보증금과 특약을 표로 정리해 주셔서 부모님께 바로 보여 드렸어요. 계약하는 날에도 함께 확인해 주셨어요.', '네', '네'],
];

export default function DemoReview() {
  const [cur, setCur] = useState({ i: 0, dir: 0 });
  const r = REVIEW[cur.i];
  const pick = (i) => {
    if (i === cur.i) return;
    setCur({ i, dir: i ? 1 : -1 });
    say(KINDS[i] + ' 후기');
  };
  return (
    <div className="card-demo" data-demo="review">
      <div className="cd-head"><b>계약 후기</b><span className="sure"><OkIcon />학교 인증</span></div>
      <div className="tags" role="group" aria-label="계약 종류">
        {KINDS.map((x, i) => <button type="button" className="chip cm-press" data-r={i} aria-pressed={i === cur.i} key={x} onClick={() => pick(i)}>{x}</button>)}
      </div>
      <SwapPanel className="rv" id={cur.i} dir={cur.dir}>
        <p>{r[0]}</p>
        <div className="qa"><span>설명이 충분했나요? <b>{r[1]}</b></span><span>약속을 지켰나요? <b>{r[2]}</b></span></div>
      </SwapPanel>
    </div>
  );
}
