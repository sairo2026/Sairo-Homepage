/* 화면 맨 아래의 문의 안내 띠. */
import { Btn } from './Go.jsx';

export default function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>함께 이을 곳을 찾습니다</h2>
          <p>서비스 도입, 학교·기관 협력, 그 밖의 이야기를 기다립니다.</p>
        </div>
        <Btn a={['문의하기', '#/contact']} kind="main" />
      </div>
    </section>
  );
}
