# 윤슬 수업 활동 노트

윤슬교육개발원의 시니어 수업에서 사용한 활동을 기록하는 React 웹앱입니다. 활동 이름, 과목, 시간, 준비물, 진행 방법을 저장하고, 과목별로 찾아 다음 수업에 활용할 수 있습니다.

기존 윤슬교육 홈페이지의 **웹 개발 프로젝트** 영역에 활동 노트 바로가기를 추가합니다. 같은 GitHub Pages 사이트의 `class-notes/`에서 React 앱이 열립니다. 로그인한 사용자는 자신의 기록만 조회하고 수정할 수 있습니다.

## 설치 및 실행

### 1. 프로젝트 폴더 열기

이 `yunseul-class-notes` 폴더를 기존 윤슬교육 홈페이지의 `index.html`과 같은 위치에 넣습니다. Ubuntu 터미널에서 아래 명령을 한 줄씩 실행합니다.

```bash
cd ~/all-in-one-1-1-portfolio/yunseul-class-notes
node -v
npm ci
```

Node.js 22.12 이상을 사용합니다. 첫 화면부터 확인하려면 `npm run dev`를 실행하고 터미널에 나온 로컬 주소를 엽니다. 활동 기록까지 확인하려면 다음 두 설정을 먼저 마칩니다.

### 2. Supabase 연결

1. [Supabase 대시보드](https://supabase.com/dashboard)에서 이 앱에 사용할 프로젝트를 만들거나 선택합니다.
2. VS Code에서 [supabase/activities.sql](supabase/activities.sql)을 엽니다. 파일 내용 전체를 복사해 Supabase의 **SQL Editor → New query**에 붙여넣고 **Run**을 누릅니다. `activities` 테이블과 계정별 접근 정책을 만듭니다.
3. Supabase의 **Authentication → Users**에서 이메일·비밀번호로 로그인할 계정을 추가합니다. 직접 계정을 만드는 경우 대시보드의 이메일 확인 옵션을 사용하세요.
4. 프로젝트의 **Connect** 화면에서 **Project URL**과 **Publishable key**를 찾습니다. 이 앱 폴더에서 아래 명령으로 `.env.local`을 처음 한 번 만듭니다.

```bash
cp -n .env.example .env.local
```

5. VS Code에서 `.env.local`을 열어 아래 두 항목에 각각 값을 붙여넣고 저장합니다. 예시 문자열을 실제 값으로 바꿉니다.

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

`sb_publishable_`로 시작하는 키는 브라우저에서 쓰는 공개용 키입니다. `sb_secret_` 키, `service_role` 키, 로그인 비밀번호는 브라우저 코드와 GitHub 저장소에 넣지 않습니다. `.gitignore`로 `.env`와 `.env.local`이 Git에 올라가지 않도록 설정했습니다. 기록의 접근 권한은 Supabase의 행 수준 보안(RLS)으로 제어합니다. [Supabase React 연결 안내](https://supabase.com/docs/guides/getting-started/tutorials/with-react) · [Supabase RLS 안내](https://supabase.com/docs/guides/database/postgres/row-level-security)

### 3. 내 컴퓨터에서 확인

```bash
npm run dev
```

터미널에 나온 주소를 열고 로그인합니다. 활동을 하나 등록한 뒤 목록, 상세, 수정, 삭제가 순서대로 되는지 확인합니다. `.env.local`을 바꿨다면 `Ctrl+C`로 개발 서버를 종료하고 다시 실행하세요.

## 기존 홈페이지에 연결하고 배포

기존 저장소의 GitHub Actions가 정적 홈페이지와 React 활동 노트를 함께 배포합니다. Actions는 배포할 파일을 임시 폴더에 만들고, 기존 홈페이지의 **웹 개발 프로젝트**에 바로가기를 넣습니다. 기존 홈페이지 파일을 로컬에서 직접 덮어쓸 필요는 없습니다.

1. 저장소 **Settings → Secrets and variables → Actions → New repository secret**에서 `YUNSEUL_SUPABASE_PUBLISHABLE_KEY`를 등록합니다.
2. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다. 기존 `github.io` 주소는 그대로 사용합니다.
3. **Actions → 윤슬교육 홈페이지 배포 → Run workflow**에서 `main`을 선택합니다. 배포 후에는 관련 파일이 `main`에 올라갈 때 자동으로 다시 배포합니다.
4. 배포 성공 후 [기존 윤슬교육 홈페이지](https://kimzzi.github.io/all-in-one-1-1-portfolio/#projects)에서 **활동 노트 열기**를 선택합니다.

미션 제출 시에는 [활동 노트 배포 주소](https://kimzzi.github.io/all-in-one-1-1-portfolio/class-notes/)와 [GitHub 저장소](https://github.com/kimzzi/all-in-one-1-1-portfolio)를 함께 제출합니다. 평가용 계정이 필요하면 별도 계정의 로그인 정보를 허용된 비공개 제출 채널에 전달합니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 기술 스택과 구조

| 기술 | 사용한 곳 |
| --- | --- |
| React 19 | 재사용 컴포넌트, 제어 입력, Context, 상태에 따른 화면 갱신 |
| React Router | 공통 레이아웃, 보호 라우트, 동적 상세 경로, 404 안내 |
| Vite · JavaScript · CSS | 로컬 개발, 정적 배포 빌드, 모바일 화면과 화면 전환 |
| Supabase Auth · PostgreSQL | 이메일 로그인, 활동 기록 CRUD, 계정별 데이터 접근 |

| 폴더 | 역할 |
| --- | --- |
| [src/pages](src/pages) | 홈, 목록, 상세, 등록·수정, 로그인, 사용 안내, 찾을 수 없는 페이지 |
| [src/components](src/components) | 버튼, 필드, 카드, 상태 안내, 폼, 미리보기 등 |
| [src/hooks](src/hooks) | 로그인 상태, 활동 목록·상세 조회, 재시도와 이전 요청 정리 |
| [src/lib](src/lib) | Supabase 연결, 데이터 요청, 과목 이름과 입력 검증 |
| [supabase](supabase) | 활동 테이블과 접근 정책 SQL |
| [scripts](scripts) | 기존 홈페이지 연결 스크립트 |

### 주요 라우트

기존 GitHub Pages에서 하위 페이지를 새로고침할 수 있도록 HashRouter를 썼습니다. 실제 주소는 아래 경로를 `class-notes/#` 뒤에 붙인 형태입니다. [React Router의 HashRouter 안내](https://reactrouter.com/api/declarative-routers/HashRouter)

| 경로 | 화면 |
| --- | --- |
| `/` | 활동 노트 홈 |
| `/activities` | 활동 목록과 과목 필터 |
| `/activities/new` | 새 활동 등록 |
| `/activities/:activityId` | 저장한 활동 읽기와 삭제 |
| `/activities/:activityId/edit` | 기존 활동 수정 |
| `/login` | 이메일 로그인 |
| `/guide` | 사용 안내 |
| 그 외 | 페이지를 찾을 수 없다는 안내 |

### 미션에서 설명할 React 흐름

- **props와 state** — 목록은 Supabase에서 읽은 활동을 `ActivityCard`의 `activity` prop으로 내려줍니다. 과목 선택은 목록 화면의 state이고, 제목과 진행 방법은 `ActivityForm`의 state입니다. 로그인 정보는 여러 화면에서 사용하므로 Context에 둡니다.
- **useEffect와 데이터 조회** — `useActivities`와 `useActivity`가 공통 요청 훅을 사용합니다. 상세 경로의 ID 또는 다시 시도 횟수가 바뀌면 요청을 시작하고, 화면을 떠나면 이전 요청을 취소합니다.
- **사용자 이벤트에서 화면까지** — 과목을 바꾸면 해당 카드만 나옵니다. 폼에 입력하면 미리보기가 즉시 바뀝니다. 저장 버튼을 누르면 검증 후 버튼이 비활성화되고, 성공하면 상세 화면과 완료 메시지가 표시됩니다.
- **비동기 상태** — 공통 `StatusPanel`이 로딩, 조회 오류, 빈 결과를 표시합니다. 저장이나 삭제에 실패하면 같은 화면에서 안내합니다. 과목 필터 결과는 `useMemo`로 계산합니다.
- **재사용 컴포넌트** — `Button`, `PageHeader`, `StatusPanel`, `Field`, `CategoryBadge`, `ActivityCard`, `NotePreview`, `Flash`, `ActivityForm`, `ActivityLoader`가 props를 받아 화면이나 동작을 바꿉니다.

### 배포 후 제출 전 점검

- 목록이 비었을 때 첫 활동 기록 버튼이 나오는지 확인합니다.
- 필수값을 비워 두고 저장해 입력칸 근처에 안내가 나오는지 확인합니다.
- 수업 활동을 만들어 상세 화면으로 이동하고, 새로고침해 저장된 내용이 남는지 확인합니다.
- 내용을 수정하고 목록에서 필터를 바꿔 확인한 뒤, 만든 테스트 활동을 삭제합니다.
- 로그아웃 상태로 활동 상세 주소를 열어 로그인으로 이동하는지, 잘못된 주소는 안내 화면을 보여 주는지 확인합니다.
