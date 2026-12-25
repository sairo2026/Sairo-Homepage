/* 문의 ( /contact, /contact/adopt 등 ): 문의 종류를 고르면 메일 제목과 적을 항목을 미리 채웁니다. 메일 주소 복사 단추가 있습니다.
   보내는 곳과 항목은 content.js의 mail, phone, ask */
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE as S } from '../content.js';
import { OkIcon } from '../components/Icons.jsx';
import { say } from '../lib/live.js';
import { isService } from '../lib/paths.js';
import useTitle from '../hooks/useTitle.js';

const enc = encodeURIComponent;
/* 문의 종류의 [이름, 안내, 항목]. 서비스 화면에서 왔으면 그 서비스에 맞춘 안내와 항목을 씁니다 */
function askOf(k, svc) {
  const a = S.ask[k], own = a && svc && S.askFor[svc] && S.askFor[svc][k];
  return own ? [a[0], own[0], own[1]] : a;
}
/* 고른 종류에 맞춘 메일 주소 */
function mailto(k, svc) {
  const a = askOf(k, svc);
  return 'mailto:' + S.mail + (a ? '?subject=' + enc('[' + a[0] + (svc ? ' · ' + S.services[svc].name : '') + '] ') + '&body=' + enc(a[2].map((x) => x + ': ').join('\r\n') + '\r\n') : '');
}

const COPY = '메일 주소 복사';

export default function Contact({ ask }) {
  useTitle('문의');
  const [query] = useSearchParams();
  const svc = isService(query.get('service')) ? query.get('service') : '';
  const [picked, setPicked] = useState(ask || '');
  const [copy, setCopy] = useState({ text: COPY, ok: false });
  const copyBtn = useRef(null), timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = () => {
    const ok = () => {
      setCopy({ text: '복사했습니다', ok: true });
      say('메일 주소를 복사했습니다');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopy({ text: COPY, ok: false }), 3000);
    };
    /* 옛 브라우저나 보안 연결이 아닌 곳에서 쓰는 방법 */
    const old = () => {
      const a = document.createElement('textarea');
      a.value = S.mail;
      a.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(a);
      a.select();
      let y = false;
      try { y = document.execCommand('copy'); } catch { /* 복사하지 못함 */ }
      a.remove();
      copyBtn.current.focus();
      if (y) ok();
      else { setCopy({ text: '아래 주소를 길게 눌러 복사해 주세요', ok: false }); say('복사하지 못했습니다. 아래 주소를 직접 복사해 주세요'); }
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(S.mail).then(ok, old); else old();
  };

  return (
    <section>
      <div className="wrap two" data-contact>
        <div>
          <h1 tabIndex={-1}>함께 이을 곳을<br />찾습니다</h1>
          <p className="lead-p">서비스 도입부터 사업 제휴, 기술 협력까지. 더 나은 변화를 함께 만들어 갈 여러분의 제안을 기다립니다.</p>
        </div>
        <div>
          <fieldset className="asks">
            <legend>{svc ? S.services[svc].name + ', 어떤 이야기인가요?' : '어떤 이야기인가요?'}</legend>
            {Object.keys(S.ask).map((x) => (
              <label className="ask cm-press cm-press--row" key={x}>
                <input type="radio" name="ask" value={x} checked={picked === x} onChange={() => setPicked(x)} />
                <span><b>{S.ask[x][0]}</b><span>{askOf(x, svc)[1]}</span></span>
                <OkIcon />
              </label>
            ))}
          </fieldset>
          <p className="hint">고르시면 메일에 적을 항목을 미리 채워 드립니다.</p>
          <div className="acts">
            <a className="btn btn-main cm-press cm-press--on-brand send" href={mailto(picked, svc)}>메일 보내기</a>
            <button type="button" className={'btn btn-line cm-press copy' + (copy.ok ? ' is-ok' : '')} ref={copyBtn} onClick={onCopy}>{copy.text}</button>
          </div>
          <p className="hint">메일 앱이 열리지 않으면 주소를 복사해 보내 주세요.</p>
          <dl className="info">
            <div><dt>메일</dt><dd>{S.mail}</dd></div>
            <div><dt>전화</dt><dd><a className="link" href={'tel:' + S.phone.replace(/-/g, '')}>{S.phone}</a></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
