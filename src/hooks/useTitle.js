/* 화면마다 브라우저 탭의 제목을 바꿉니다. */
import { useEffect } from 'react';

export default function useTitle(name) {
  useEffect(() => {
    document.title = name === '사이로' ? '사이로 · 그 사이를 잇고, 더 나은 변화를 만듭니다' : name + ' · 사이로';
  }, [name]);
}
