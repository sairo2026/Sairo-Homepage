/* 예시 화면 이름표. content.js의 shots에 적힌 이름(예: 'visit')으로 예시 화면을 찾습니다. */
import DemoVisit from './DemoVisit.jsx';
import DemoReview from './DemoReview.jsx';
import DemoDeal from './DemoDeal.jsx';
import { DemoPick, DemoBook } from './DemoTabs.jsx';
import { DemoVerify, DemoOffice } from './DemoOnce.jsx';

export default {
  visit: DemoVisit,
  review: DemoReview,
  deal: DemoDeal,
  pick: DemoPick,
  book: DemoBook,
  verify: DemoVerify,
  office: DemoOffice,
};
