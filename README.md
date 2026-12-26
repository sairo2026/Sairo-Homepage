# 사이로 회사 홈페이지

사이로(SAIRO) 회사 홈페이지입니다. 리액트로 만든 정적 사이트이고 서버(백엔드)가 없습니다. HTML·JS(JSX)·CSS만 씁니다.

## 실행

Node.js 20.19 이상(또는 22.12 이상)이 필요합니다.

```bash
npm install        # 처음 한 번
npm run dev        # 고치면서 보기 (http://localhost:5173)
npm run build      # 배포용 파일을 dist/ 에 만들기
npm run preview    # dist/ 를 그대로 띄워 확인 (http://localhost:4173)
npm run lint       # 코드 검사
```

VS Code에서는 이 폴더(`sairo-homepage`)를 열면 됩니다. 처음 열 때 권장 확장(ESLint, EditorConfig)을 설치하라는 안내가 나옵니다.

## 쓰는 것

| 도구 | 쓰임 |
|---|---|
| Vite | 개발 서버와 빌드 |
| React | 화면 |
| react-router-dom | 주소와 화면 연결 |
| ESLint | 코드 검사(개발할 때만) |

타입스크립트, 테일윈드, UI 라이브러리, CSS-in-JS는 쓰지 않습니다.

## 어디를 고치나

| 고치고 싶은 것 | 파일 |
|---|---|
| **글 대부분** (서비스 소개, 뉴스, 구성원, 숫자 줄, 걸어온 길, 회사 정보, 문의 항목, 메일·전화) | `src/content.js` |
| 첫 화면의 글과 순서 | `src/pages/Home.jsx` |
| 회사 소개의 글과 순서 | `src/pages/About.jsx` |
| 구성원 화면 | `src/pages/People.jsx` |
| 서비스 목록 / 서비스 상세 | `src/pages/Services.jsx` / `src/pages/ServiceDetail.jsx` |
| 뉴스 목록 / 뉴스 글 틀 | `src/pages/News.jsx` / `src/pages/NewsArticle.jsx` |
| 문의 화면 | `src/pages/Contact.jsx` |
| 없는 주소 화면 | `src/pages/NotFound.jsx` |
| 상단 메뉴, 휴대전화 메뉴 | `src/components/Header.jsx` |
| 펼침 메뉴의 칸과 그림 | `src/components/MegaMenu.jsx` |
| 아래쪽 사업자 정보 | `src/components/Footer.jsx` |
| 화면 아래 문의 안내 띠 | `src/components/Cta.jsx` |
| 노선도(나아가는 길) | `src/components/RouteMap.jsx` |
| 눌러 보는 예시 화면 | `src/components/demos/` |
| 색, 글자 크기, 간격, 배치 | `src/styles/site.css` |
| 그림, 사진 | `public/img/`, `public/news/` (주소는 `src/content.js`에 적음) |
| 로고, 글꼴 | `public/logo.png`, `public/logo-white.png`, `public/fonts/` |
| 탭 아이콘(집 모양 심볼) | `public/favicon.png` |
| 탭 제목의 기본값, 검색 설명 | `index.html`, `src/hooks/useTitle.js` |
| 주소 규칙(`/about#path` 같은 구역 이름) | `src/lib/paths.js`, `src/App.jsx` |

### 자주 하는 일

- **뉴스 글 추가**: `src/content.js`의 `news` 맨 앞에 한 건을 넣습니다. `id`가 주소(`/news/<id>`)가 됩니다. 사진은 `public/img/`에 넣고 `pic.src`에 `img/파일이름`으로 적습니다. 맨 앞 글이 첫 화면과 펼침 메뉴에 크게 보입니다.
- **숫자 줄 고치기**: `src/content.js`의 `facts`.
- **구성원 한 문장 넣기**: `src/content.js`의 `people[].word`에 본인이 쓴 문장을 넣으면 화면에 나타납니다. 비어 있으면 보이지 않습니다.
- **서비스 화면 사진 바꾸기**: `src/content.js`의 `services.<이름>.shots`. 사진이면 `{ src, alt, cap }`, 예시 화면이면 이름(`'visit'` 등, 목록은 `src/components/demos/index.js`).
- 글 안의 `<br>`은 줄바꿈입니다. 사진은 비율을 지킨 채 틀에 맞춰 잘리며 늘어나지 않습니다.

## 주소

| 주소 | 화면 |
|---|---|
| `/` | 첫 화면 |
| `/about` | 회사 소개. `/about#goal` `#story` `#heard` `#history` `#path` `#rule` `#tech` `#info`로 구역 이동 |
| `/people` | 구성원. `/people#dev` `#plan` `#design` `#steps` |
| `/services` | 서비스 목록. `/services#sairo`처럼 한 서비스로 이동 |
| `/services/sairo` `/services/naejip` `/services/jungaesasu` `/services/greendrawing` | 서비스 상세 |
| `/news` `/news/company` `/news/service` | 뉴스 목록(전체 · 회사 소식 · 서비스 소식) |
| `/news/<글 id>` | 뉴스 글 |
| `/contact` `/contact/adopt` `/contact/partner` `/contact/etc` | 문의(종류를 미리 고름) |
| 그 밖 | 없는 주소 화면 |

## 폴더 구조

```
sairo-homepage/
├── index.html              문서 틀(언어, 제목, 설명, 파비콘)
├── package.json            이름과 명령(dev · build · preview · lint)
├── vite.config.js          Vite 설정
├── eslint.config.js        코드 검사 규칙
├── vercel.json             Vercel 설정(모든 주소를 index.html로)
├── .editorconfig .gitignore .vscode/
├── public/                 그대로 배포되는 파일
│   ├── fonts/              Pretendard 4굵기
│   ├── img/  news/         사진과 화면 그림
│   ├── logos/              서비스 로고(그린도면 · 내집마련 · 중개사수)
│   ├── logo.png  logo-white.png
│   └── _redirects          Netlify 같은 곳에서 새로고침해도 열리게 하는 규칙
└── src/
    ├── main.jsx            시작점
    ├── App.jsx             전체 틀과 주소 연결
    ├── content.js          글과 자료 (가장 자주 고치는 곳)
    ├── pages/              화면 9개
    ├── components/         상단 · 아래쪽 · 노선도 · 공용 조각
    │   └── demos/          눌러 보는 예시 화면
    ├── hooks/              화면 이동 때 스크롤·초점, 스크롤 효과, 탭 제목
    ├── lib/                주소 규칙, 스크롤, 움직임 키트
    └── styles/             site.css(모양), comes-motion.css(움직임 키트)
```

`src/lib/comes-motion.js`와 `src/styles/comes-motion.css`는 디자인팀 인터랙션 키트 복사본이라 고치지 않습니다.

## 배포 (Vercel)

1. 이 폴더를 GitHub 저장소 `sairo2026/Sairo-Homepage`에 올립니다. `node_modules`, `dist`는 `.gitignore`로 빠집니다.
2. Vercel에서 **Add New → Project**로 그 저장소를 불러옵니다.
3. 설정은 `vercel.json`에 들어 있어 그대로 두면 됩니다. 화면에서 확인할 값은 아래와 같습니다.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - 환경 변수: 없음
4. Deploy를 누릅니다. 그 뒤로는 `main`에 올릴 때마다 자동으로 다시 배포됩니다.
5. 도메인은 Vercel 프로젝트의 **Settings → Domains**에서 연결합니다.

`vercel.json`의 rewrites가 모든 주소를 `index.html`로 보내므로 `/about`에서 새로고침해도 열립니다. 다른 정적 호스팅(Netlify, Cloudflare Pages)은 `public/_redirects`가 같은 일을 합니다.

### 공개 전에 할 일

- `index.html`의 `<meta name="robots" content="noindex">`는 검색에 잡히지 않게 하는 줄입니다. 검색에 나오게 하려면 지웁니다.
