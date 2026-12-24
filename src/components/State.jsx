/* 서비스 상태 표시(운영 중 · 준비 중 · 개발 중). */
export default function State({ s }) {
  return <span className={'state state-' + s.tone}>{s.state}</span>;
}
