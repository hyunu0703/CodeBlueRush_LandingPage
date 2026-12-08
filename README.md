# CodeBlue Rush — 게임 개발 포트폴리오

채용 담당자가 게임의 정체성, 구현 범위, 기술적 판단 근거를 순서대로 확인하는 단일 페이지입니다.

## 열기

`index.html`을 브라우저에서 바로 열 수 있습니다. 설치·빌드·외부 라이브러리가 필요하지 않습니다.

페이지 디자인은 `index.html`에 포함되어 있어 별도 CSS 요청이 실패하거나 이전 CSS가 캐시에 남아 있어도 적용됩니다. 스타일 수정은 `styles.css`에서 하고 `npm run build`로 HTML에 반영한 뒤 두 파일을 함께 배포합니다. `npm run check`는 HTML에 포함된 CSS와 원본이 일치하는지도 확인합니다. GitHub Pages의 `main / (root)` 배포에서는 이미 반영된 `index.html`을 그대로 사용합니다.

로컬 서버가 필요하면 Node.js에서 `npm run dev`를 실행합니다. 주소는 `http://127.0.0.1:4173`이며 Ctrl+C로 종료합니다. PORT 환경변수로 포트를 변경할 수 있습니다.

## 구성

1. 키 비주얼·게임 정의·데모 진입
2. 개발자·장르·기술·플랫폼
3. 핵심 구현 다섯 영역
4. 실제 게임 캡처와 미션 흐름
5. 충돌 피해·교통 판단·맵 생성의 기술 사례 및 소스 링크
6. 주행·진행 저장 보충 설명
7. WebGL 데모·키보드 조작

JavaScript는 충돌 각도 예시, 현재 탐색 항목, 읽기 진행선을 보조합니다. 본문과 내부 이동, 검증 범위 펼치기는 JavaScript 없이 사용할 수 있습니다.

## 파일

- index.html, styles.css, script.js: 사이트 본체
- images/cover.png: 기존 프로젝트 키 비주얼
- images/gameplay.jpg: 기존 gameplay.svg 안의 JPEG를 재압축 없이 추출한 실제 캡처
- images/icon.png: 아이콘
- DESIGN_PLAN.md: 기존 페이지 평가·정보 구조·디자인·소스 근거
- IMPLEMENTATION_REPORT.md: 구현 및 검증 결과
- tools/serve.mjs: 로컬 정적 미리보기 서버

기존 원본 Notion HTML과 이미지 자료는 보존했습니다. 정적 호스팅에는 사이트 본체와 images 폴더를 업로드하면 됩니다.

## 검증

- 320·390·768·1280px 브라우저 폭에서 가로 넘침 없음
- 390px 제목 잘림 발견 후 수정 및 재확인
- 데스크톱·모바일·태블릿 대표 화면 시각 확인
- 실제 캡처와 키 비주얼 로드, 내부 앵커 및 현재 탐색 항목 확인
- 충돌 예시: 0°에서 60.0 km/h·5.0%p, 90°에서 0.0 km/h·0.0%p
- 슬라이더 Home/End/방향키와 검증 범위 펼치기 확인
- 공개 GitHub PatientHealth.cs 및 Workers Unity 플레이어 접근 확인
- 브라우저 콘솔 오류 0건, JS 구문 검사 및 git diff --check 통과

이번 작업은 웹페이지 개편입니다. Unity 테스트나 전체 미션 플레이, 모바일 실기기 검증을 새로 수행하지 않았습니다. 커밋·푸시·배포하지 않았습니다.
