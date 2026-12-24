/* 아래쪽 정보: 로고, 메뉴, 사업자 정보. 사업자 정보 글은 이 파일에서 고칩니다. */
import { Link } from 'react-router-dom';
import { SITE as S } from '../content.js';

export default function Footer({ route, inert }) {
  return (
    <footer className="foot" inert={inert}>
      <div className="wrap">
        <div className="foot-top">
          <img src="/logo.png" alt="사이로" width="138" height="26" />
          <nav aria-label="아래 메뉴">
            {S.nav.map((n) => <Link key={n[0]} className="nav-i" data-k={n[0]} to={'/' + n[0]} aria-current={route === n[0] ? 'page' : undefined}>{n[1]}</Link>)}
          </nav>
        </div>
        <p>
          <span>사이로 · 대표 김태환 · 사업자등록번호 704-16-02872 · 통신판매업 신고 제 2026-고양덕양구-2847 호</span><br />
          <span>경기 고양시 덕양구 백양로 51 902호 A-5 · 010-3267-2194 · sairowork26@gmail.com</span><br />
          © 2026 사이로
        </p>
      </div>
    </footer>
  );
}
