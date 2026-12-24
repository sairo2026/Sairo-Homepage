/* content.js의 글에 든 <br>을 줄바꿈으로 바꿔 그립니다. */
import { Fragment } from 'react';

export default function Lines({ text }) {
  return text.split('<br>').map((t, i) => <Fragment key={i}>{i > 0 && <br />}{t}</Fragment>);
}
