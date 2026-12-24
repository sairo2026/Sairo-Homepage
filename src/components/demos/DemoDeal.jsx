/* 사이로 예시: 계약 일정. 누르면 끝낸 일로 표시하고 위의 숫자가 바뀝니다. 날짜는 예시입니다. */
import { useState } from 'react';
import { OkIcon } from '../Icons.jsx';

const STEPS = [['12.18', '계약서 작성', true], ['1.15', '잔금', false], ['1.16', '입주', false]];

export default function DemoDeal() {
  const [done, setDone] = useState(STEPS.map((x) => x[2]));
  const toggle = (i) => setDone(done.map((v, k) => (k === i ? !v : v)));
  return (
    <div className="card-demo" data-demo="deal">
      <div className="cd-head"><b>햇살빌라 302호 계약</b><span className="cd-count">{done.filter(Boolean).length + ' / ' + done.length}</span></div>
      {STEPS.map((x, i) => (
        <button type="button" className="visit check cm-press" aria-pressed={done[i]} key={x[0]} onClick={() => toggle(i)}>
          <time>{x[0]}</time><b>{x[1]}</b><OkIcon />
        </button>
      ))}
      <p className="cd-tip">누르면 끝낸 일로 표시합니다</p>
    </div>
  );
}
