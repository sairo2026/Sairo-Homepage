/* 뉴스 사진 틀. 사진이 없고 label이 있으면 글자 판을 그립니다. 사진은 비율을 지킨 채 틀에 맞춥니다. */
import { asset } from '../lib/paths.js';

export default function Pic({ c, alt }) {
  if (c.label) return <span className="pic pic-type"><b>{c.label}</b><small>{c.sub}</small></span>;
  return (
    <span className={'pic' + (c.shot ? ' pic-shot' : '')}>
      <img src={asset(c.src)} alt={alt ? c.alt : ''} width="1120" height="630" />
    </span>
  );
}
