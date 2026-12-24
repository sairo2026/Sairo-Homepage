/* 내집마련 예시 두 가지: 학교 인증(verify)과 방문 신청(office). 단추를 누르면 끝났다고 표시하고, 다시 누르면 되돌립니다. */
import { useState } from 'react';
import { OkIcon } from '../Icons.jsx';
import { say } from '../../lib/live.js';

/* 한 번 누르면 글이 바뀌는 단추 */
function OnceButton({ label, done }) {
  const [on, setOn] = useState(false);
  const click = () => { setOn(!on); say(!on ? done : label); };
  return <button type="button" className={'btn btn-main cm-press wide' + (on ? ' is-ok' : '')} onClick={click}>{on ? done : label}</button>;
}

export function DemoVerify() {
  return (
    <div className="card-demo" data-demo="once" data-done="인증했습니다">
      <div className="cd-head"><b>학교 인증</b></div>
      <p className="field"><small>학교 메일</small>student@school.ac.kr</p>
      <OnceButton label="인증하기" done="인증했습니다" />
      <p className="cd-tip">같은 학교 학생의 후기를 볼 수 있습니다</p>
    </div>
  );
}

export function DemoOffice() {
  return (
    <div className="card-demo" data-demo="once" data-done="신청했습니다">
      <div className="cd-head"><b>학교 앞 중개사무소</b><span className="sure"><OkIcon />계약 후기</span></div>
      <div className="visit"><time>오늘</time><p><b>방문할 수 있는 시간</b><span>15:00, 16:30</span></p></div>
      <div className="visit"><time>후기</time><p><b>설명이 충분했어요</b><span>월세 계약 학생</span></p></div>
      <OnceButton label="방문 신청" done="신청했습니다" />
    </div>
  );
}
