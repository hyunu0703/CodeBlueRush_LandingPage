# CodeBlue Rush 게임 홍보 랜딩페이지

`index.html`을 브라우저에서 바로 열거나, Node.js에서 `npm run dev`를 실행하고 `http://127.0.0.1:4173`을 엽니다. 로컬 서버는 Ctrl+C로 종료하며 `PORT` 환경변수로 포트를 바꿀 수 있습니다.

페이지 스타일은 `styles.css`에서 편집합니다. `npm run build`로 CSS를 `index.html`에 반영하고, `npm run check`로 반영 상태와 JavaScript 구문을 검사합니다. 기존 GitHub Pages의 `main / (root)` 방식은 CSS가 포함된 `index.html`을 사용합니다. 이미지와 스크립트는 저장소 기준 상대 경로로 연결합니다.

## 의견 접수 설정

현재 의견 접수는 준비 중이며 보내기 버튼은 비활성화되어 있습니다. 접수를 연결하려면 승인된 HTTPS URL과 요청 형식, HTTP 상태와 함께 접수 성공 여부를 판정할 응답 형식이 필요합니다. 서비스 설정에서 GitHub Pages 공개 주소와 사용하는 로컬 개발 주소의 요청을 허용하는지 확인합니다. 전송에는 의견 유형과 의견만 사용하며 인증 비밀은 클라이언트 코드에 넣지 않습니다.
