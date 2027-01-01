/**
 * 대구광역시 달서구족구협회 공식 홍보 웹사이트 설정 파일
 * ---------------------------------------------------------
 * [사용 방법]
 * 1. 함께 제공된 `구글시트_업로드용_웹사이트데이터.xlsx`를 구글 드라이브에 올리고
 *    "Google 스프레드시트로 열기" 후 [공유 > 링크가 있는 모든 사용자(뷰어)]로 설정하세요.
 * 2. 구글 시트 주소창에서 `/d/` 와 `/edit` 사이의 ID를 복사해 아래 GOOGLE_SHEET_ID에 붙여넣으세요.
 *    예) https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit
 *        -> GOOGLE_SHEET_ID: "1AbCdEfGhIjKlMnOpQrStUvWxYz"
 * 3. 빈 값("")으로 두면 기본 샘플 데이터로 자동 동작합니다.
 */
window.SITE_CONFIG = {
  // 구글 스프레드시트 ID (여기에 붙여넣기만 하면 자동 연동됩니다)
  GOOGLE_SHEET_ID: "",

  // 구글 시트 하단 탭 이름 (기본 템플릿과 동일하게 유지 권장)
  SHEETS: {
    CLUBS: "클럽목록",
    TOURNAMENTS: "대회일정",
    SETTINGS: "공지설정",
  },

  // 기본 공식 채널 링크 (구글 시트 '공지설정' 탭에서 덮어쓰기 가능)
  LINKS: {
    CAFE_MAIN: "https://cafe.daum.net/dalseogujokgu",
    CAFE_NOTICE: "https://cafe.daum.net/dalseogujokgu",
    CAFE_JOIN: "https://cafe.daum.net/dalseogujokgu",
    YOUTUBE: "https://www.youtube.com/results?search_query=%EB%8B%AC%EC%84%9C%EA%B5%AC%EC%A1%B1%EA%B5%AC%ED%98%91%ED%9A%8C",
    INSTAGRAM: "",
    KAKAO_OPENCHAT: "",
  },
};
