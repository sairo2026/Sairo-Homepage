/* 서비스 로고. 로고가 바뀌면 public/logos 의 같은 이름 파일만 바꾸면 됩니다(사이로는 public/logo.png).
   원본은 디자인브랜딩 폴더의 서비스 로고이며, 회사 소개서 7쪽과 같은 로고입니다. */
import { SITE as S } from '../content.js';

/* [파일, 원본 가로, 원본 세로] */
const FILE = {
  sairo: ['/logo.png', 973, 183],
  greendrawing: ['/logos/greendrawing.svg', 789, 212],
  naejip: ['/logos/naejip.svg', 774, 212],
  jungaesasu: ['/logos/jungaesasu.svg', 876, 212],
};

export default function Logo({ k }) {
  const [src, w, h] = FILE[k];
  return <img className={'s-logo s-logo-' + k} src={src} alt={S.services[k].name} width={w} height={h} />;
}
