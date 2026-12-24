/* 뉴스 목록의 한 줄. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';
import Pic from './Pic.jsx';
import { Chevron } from './Icons.jsx';

export default function NewsRow({ n }) {
  return (
    <Link className="news" data-id={n.id} to={'/news/' + n.id}>
      <Pic c={n.pic} />
      <span className="n-tx">
        <span className="n-top"><span className="n-kind">{S.kinds[n.kind]}</span><time>{n.date}</time></span>
        <b>{n.title}</b>
        <span className="n-sum">{n.body[0]}</span>
      </span>
      <Chevron />
    </Link>
  );
}
