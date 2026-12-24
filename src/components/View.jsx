/* 서비스 화면 한 장. content.js의 shots[n]이 사진이면 사진을, 이름(예: 'visit')이면 눌러 보는 예시 화면을 그립니다. */
import { SITE as S } from '../content.js';
import { asset } from '../lib/paths.js';
import DEMOS from './demos/index.js';

export default function View({ k, n, eager }) {
  const x = S.services[k].shots[n];
  if (typeof x === 'string') {
    const Demo = DEMOS[x];
    return (
      <figure className="scr scr-mock">
        <Demo />
        <figcaption>예시 화면입니다. 눌러 볼 수 있습니다.</figcaption>
      </figure>
    );
  }
  return (
    <figure className="scr">
      <img src={asset(x.src)} alt={x.alt} width="1600" height={x.h || 1000} loading={eager ? undefined : 'lazy'} />
      <figcaption>{x.cap}</figcaption>
    </figure>
  );
}
