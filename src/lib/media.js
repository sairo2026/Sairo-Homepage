/* 화면 폭과 커서 조건. 901px부터 넓은 화면(상단 메뉴가 보이는 폭)으로 봅니다. */
export const wide = window.matchMedia('(min-width:901px)');
export const hoverable = window.matchMedia('(hover:hover)').matches;
