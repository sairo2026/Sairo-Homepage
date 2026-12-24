/* 링크와 버튼. content.js의 [글, 주소] 쌍을 받아 그립니다. 주소가 'app'이면 사이로 서비스 사이트를 새 창으로 엽니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { toPath } from '../lib/paths.js';

export function Go({ to, className, children }) {
  if (to === 'app') return <a className={className} href={S.app} target="_blank" rel="noopener">{children}</a>;
  return <Link className={className} to={toPath(to)}>{children}</Link>;
}

/* 버튼 모양 링크. kind: main(남색) · line(테두리) · white(흰색) */
export function Btn({ a, kind }) {
  return <Go to={a[1]} className={'btn btn-' + kind + ' cm-press' + (kind === 'main' ? ' cm-press--on-brand' : '')}>{a[0]}</Go>;
}

/* 글자 링크 */
export function TextLink({ a }) {
  return <Go to={a[1]} className="link">{a[0]}</Go>;
}
