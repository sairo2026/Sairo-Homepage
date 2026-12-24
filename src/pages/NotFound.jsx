/* 없는 주소 화면. 정해지지 않은 주소로 들어오면 보입니다. */
import { Btn, TextLink } from '../components/Go.jsx';
import useTitle from '../hooks/useTitle.js';

export default function NotFound() {
  useTitle('없는 화면');
  return (
    <section className="none">
      <div className="wrap">
        <h1 tabIndex={-1}>찾으시는 화면이 없습니다</h1>
        <p className="lead-p">주소가 바뀌었거나 잘못 입력되었을 수 있습니다.</p>
        <div className="acts">
          <Btn a={['첫 화면으로', '#/']} kind="main" />
          <TextLink a={['문의하기', '#/contact']} />
        </div>
      </div>
    </section>
  );
}
