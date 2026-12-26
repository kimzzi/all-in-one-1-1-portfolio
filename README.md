# 윤슬교육개발원 | 기관 방문 시니어 교육

> 주간보호센터와 요양원 등 기관 담당자가 수업 사진을 보고, 우리 기관에 맞는 프로그램을 찾고, 바로 문의할 수 있는 웹사이트입니다.

올인원 1-1 미션에서 만든 김지은의 웹 개발 포트폴리오입니다. 시니어 교육 현장에서 진행하는 수업을 소개하고, 기관 담당자가 참여 인원과 희망 과목을 함께 전달할 수 있도록 구성했습니다.

**[공개 홈페이지](https://kimzzi.github.io/all-in-one-1-1-portfolio/)** · [교육 프로그램](https://kimzzi.github.io/all-in-one-1-1-portfolio/#programs) · [기관 수업 문의](https://kimzzi.github.io/all-in-one-1-1-portfolio/#contact)

![윤슬교육개발원 공개 홈페이지 데스크톱 화면과 대표 소개](evidence/01-desktop.png)

## 교육 프로그램

홈페이지에서 과목 사진을 누르면 수업 소개, 주요 활동, 갤러리를 볼 수 있습니다. 상세 화면의 **이 과목 문의하기**를 누르면 문의 양식에 해당 과목이 선택됩니다.

| 과목 | 수업 내용 |
| --- | --- |
| [신체레크레이션](https://kimzzi.github.io/all-in-one-1-1-portfolio/program.html?course=physical-recreation) | 리듬에 맞춰 몸을 풀고, 공과 팝튜브로 함께 움직입니다. |
| [실버음악](https://kimzzi.github.io/all-in-one-1-1-portfolio/program.html?course=senior-music) | 익숙한 노래와 소고로 박자를 맞추며 추억을 나눕니다. |
| [시니어미술](https://kimzzi.github.io/all-in-one-1-1-portfolio/program.html?course=senior-art) | 색칠하고 오려 붙이며 계절과 일상을 작품으로 표현합니다. |
| [인지교구](https://kimzzi.github.io/all-in-one-1-1-portfolio/program.html?course=cognitive-tools) | 색과 모양을 분류하고 칠교 조각을 맞춰 봅니다. |

## 주요 기능과 구현

| 기능 | 구현 방식 |
| --- | --- |
| 반응형 화면과 모바일 메뉴 | CSS 미디어 쿼리로 카드 배치와 메뉴를 바꾸고, 모바일 메뉴에서 항목을 고르면 메뉴를 닫습니다. |
| 다크 모드 | 선택한 화면 모드를 브라우저의 `localStorage`에 저장해 새로고침 후에도 적용합니다. |
| 스크롤 효과 | 화면에 들어온 프로그램 카드를 표시하고, 아래로 이동하면 **맨 위로** 버튼을 보여 줍니다. |
| 과목 상세와 갤러리 | JavaScript에서 과목별 소개와 사진을 읽어 같은 페이지 틀에 표시합니다. |
| 기관 수업 문의 | 기관명, 담당자, 연락처, 참여 인원, 문의 내용의 필수 입력을 확인합니다. 입력 내용은 메일 작성 화면으로 넘기거나 복사해 보낼 수 있습니다. |
| GitHub 프로젝트 | GitHub REST API로 공개 저장소 목록을 가져옵니다. 로딩, 빈 목록, 오류 상태에 각각 안내를 표시하고 오류 시 다시 시도할 수 있습니다. |

## 기능 확인 방법과 결과

| 확인 항목 | 방법과 결과 |
| --- | --- |
| 공개 배포 | GitHub Pages에서 홈페이지를 열어 로고, 대표 사진, 과목 목록과 연락처를 확인했습니다. |
| 과목 상세에서 문의로 이동 | 공개 홈페이지에서 신체레크레이션 사진을 눌러 갤러리를 열고, 문의 버튼으로 이동해 과목이 선택되는 것을 확인했습니다. |
| 모바일 메뉴 | 로컬 미리보기의 좁은 화면에서 메뉴를 열고 교육 프로그램을 선택했습니다. 해당 섹션으로 이동하면서 메뉴가 닫혔습니다. |
| 다크 모드 유지 | 공개 홈페이지에서 다크 모드를 켠 뒤 새로고침해 테마가 유지되는 것을 확인했습니다. |
| 문의 양식 | 공개 홈페이지에서 필수 항목을 비워 두고 문의 내용 복사를 눌러 입력 안내가 표시되는 것을 확인했습니다. 실제 문의 발송은 메일 앱에서 진행합니다. |
| GitHub 목록과 상태 | 공개 홈페이지에서 저장소 카드와 링크가 표시되는 것을 확인했습니다. 로컬에서는 느린 연결로 로딩 안내, 오프라인으로 오류와 재시도, 빈 데이터로 빈 목록 안내를 확인했습니다. |

## 모바일과 다크 모드

### 모바일

![공개 홈페이지 모바일 화면](evidence/02-mobile.png)

### 다크 모드

![공개 홈페이지 다크 모드 화면](evidence/03-dark-mode.png)

## 로컬 실행

1. VS Code에서 프로젝트 폴더를 엽니다.
2. `index.html`을 오른쪽 클릭하고 **Open with Live Server**를 선택합니다.
3. 브라우저에서 열린 페이지를 확인합니다. 실습에서는 `http://127.0.0.1:5500/index.html`에서 실행했습니다.

정적 HTML, CSS, JavaScript로 구성했으며, GitHub Pages는 `main` 브랜치의 최상위 폴더를 배포합니다.

## 주요 파일

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 홈페이지, 대표 소개, 과목 목록과 문의 |
| [program.html](program.html) | 과목 소개와 갤러리 |
| [css/style.css](css/style.css) | 반응형 배치, 색상, 다크 모드 |
| [js/main.js](js/main.js) | 화면 동작, 문의 입력 확인, GitHub 목록 불러오기 |
| [js/programs.js](js/programs.js) | 과목별 소개, 활동, 갤러리 사진 정보 |
| [images](images/) | 기관 로고, 대표 사진, 과목 사진 |
| [evidence](evidence/) | 미션 제출용 화면 캡처 |

### 과목 사진과 소개 바꾸기

1. 추가할 사진을 `images` 폴더에 넣습니다.
2. `js/programs.js`에서 해당 과목의 `introduction`과 `activities`를 편집합니다. 사진을 추가할 때는 `photos`에 파일명, 대체 텍스트, 사진 설명을 적습니다.
3. Live Server에서 과목 상세 화면을 확인한 뒤 수정한 파일을 커밋하고 GitHub에 올립니다.
