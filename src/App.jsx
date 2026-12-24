/* 전체 틀. 상단 메뉴, 본문(주소에 따라 화면이 바뀜), 아래쪽 정보를 놓습니다. */
import { useRef, useState } from 'react';
import { Routes, Route, useLocation, useParams } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import People from './pages/People.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import News from './pages/News.jsx';
import NewsArticle from './pages/NewsArticle.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import useRouteScroll from './hooks/useRouteScroll.js';
import useScrollRise from './hooks/useScrollRise.js';
import { routeKey, isService, isKind, isAsk, findNews } from './lib/paths.js';

/* /services/:slug — 없는 서비스 이름이면 없는 주소 화면 */
function ServiceRoute() {
  const { slug } = useParams();
  return isService(slug) ? <ServiceDetail key={slug} slug={slug} /> : <NotFound />;
}

/* /news, /news/company(분류), /news/svc-award(글) */
function NewsRoute() {
  const { id } = useParams();
  if (!id || isKind(id)) return <News kind={id || 'all'} />;
  const post = findNews(id);
  return post ? <NewsArticle key={id} post={post} /> : <NotFound />;
}

/* /contact, /contact/adopt(문의 종류를 미리 고름) */
function ContactRoute() {
  const { ask } = useParams();
  return !ask || isAsk(ask) ? <Contact key={ask || ''} ask={ask} /> : <NotFound />;
}

export default function App() {
  const location = useLocation();
  const mainRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false); /* 휴대전화 메뉴가 열려 있는지 */

  useRouteScroll(mainRef);
  useScrollRise(mainRef, location.pathname);

  const skip = (e) => { e.preventDefault(); mainRef.current.focus(); };

  return (
    <>
      <a className="skip" href="#main" onClick={skip}>본문으로 가기</a>
      <Header route={routeKey(location.pathname)} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main" tabIndex={-1} ref={mainRef} inert={menuOpen}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/people" element={<People />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceRoute />} />
          <Route path="/news/:id?" element={<NewsRoute />} />
          <Route path="/contact/:ask?" element={<ContactRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer route={routeKey(location.pathname)} inert={menuOpen} />
      <div className="cm-visually-hidden" id="live" role="status" aria-live="polite"></div>
    </>
  );
}
