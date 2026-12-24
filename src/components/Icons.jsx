/* 작은 그림 두 가지: 확인 표시(OkIcon)와 오른쪽 꺾쇠(Chevron). */
const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export function OkIcon() {
  return <svg className="ok" {...common}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.4 2.4 4.6-4.8" /></svg>;
}

export function Chevron() {
  return <svg className="chev" {...common}><path d="m9 6 6 6-6 6" /></svg>;
}
