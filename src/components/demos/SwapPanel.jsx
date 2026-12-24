/* 내용이 바뀔 때 옆에서 들어오는 칸. dir이 1이면 앞으로, -1이면 뒤로 들어옵니다. */
import { useLayoutEffect, useRef } from 'react';

export default function SwapPanel({ className, id, dir, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    el.classList.remove('cm-panel-in', 'cm-panel-in-back');
    if (dir) {
      void el.offsetWidth;
      el.classList.add(dir > 0 ? 'cm-panel-in' : 'cm-panel-in-back');
    }
  }, [id, dir]);
  return <div className={className} ref={ref}>{children}</div>;
}
