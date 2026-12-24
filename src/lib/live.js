/* 화면 읽기 프로그램에 바뀐 내용을 알립니다. App.jsx의 #live 칸에 글을 넣습니다. */
export function say(text) {
  const live = document.getElementById('live');
  if (!live) return;
  live.textContent = '';
  setTimeout(() => { live.textContent = text; }, 30);
}
