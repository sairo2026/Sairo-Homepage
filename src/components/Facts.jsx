/* 숫자 줄(출시 · 이야기를 들은 사무소 · 개업부터 출시까지 · 수상). 값은 content.js의 facts */
import { SITE as S } from '../content.js';

export default function Facts({ className = 'facts' }) {
  return (
    <dl className={className}>
      {S.facts.map((f) => <div key={f[1]}><dt>{f[1]}</dt><dd>{f[0]}</dd></div>)}
    </dl>
  );
}
