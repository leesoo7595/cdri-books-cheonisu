# CERTICOS BOOKS

카카오 책 검색 API로 책을 찾고, 마음에 드는 책을 찜해 두는 도서 검색 웹 앱입니다.

- 작성자: 천이수
- 구현 스펙: [specs/001-book-search/spec.md](specs/001-book-search/spec.md)

## 1. 프로젝트 개요

프론트엔드 사전과제로, 피그마 디자인의 6개 화면을 React, TypeScript, React Query로 구현했습니다.

- **도서 검색:** 검색어로 책을 찾고, 결과를 10개씩 이어서 불러옵니다.
- **검색 기록:** 최근 검색어를 최대 8개까지 저장하고, 브라우저를 다시 열어도 유지합니다.
- **상세 검색:** 제목, 저자명, 출판사 중 하나를 골라 그 조건으로 검색합니다.
- **상세보기:** 목록에서 책을 펼쳐 책 소개와 원가, 할인가를 봅니다.
- **찜하기:** 마음에 드는 책을 찜하고, 내가 찜한 책 화면에서 모아 봅니다.

## 2. 실행 방법 및 환경 설정

Node.js 20.19 이상이 필요합니다.

```bash
npm install
cp .env.example .env
# .env의 VITE_KAKAO_REST_API_KEY에 카카오 REST API 키를 넣습니다.
npm run dev
```

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 검사 후 빌드 |
| `npm run lint` | ESLint 검사 |

`.env`는 `.gitignore`에 들어 있어 저장소에 올라가지 않습니다.

## 3. 폴더 구조 및 주요 코드 설명

Fractal Layered Architecture(FLA)를 따릅니다. 레이어는 `_pages → _containers → _states → _components → _apis → _utils` 한 방향으로만 참조하고, 한 기능에만 쓰는 모듈은 그 기능 아래에 두며 두 곳 이상에서 쓰이면 위로 올립니다.

```
src/
├── main.tsx                         # 진입점, QueryClientProvider, Router
├── _pages/
│   ├── root-layout.tsx              # 상단 메뉴와 본문 공통 레이아웃
│   ├── search/
│   │   ├── search.tsx               # 라우트, URL 검색 조건 동기화
│   │   └── _containers/
│   │       ├── search-form/         # 전체 검색, 검색 기록, 상세 검색 팝업
│   │       └── book-results/        # 로딩·에러·빈 결과·성공 분기, useInfiniteQuery
│   └── wishlist/
│       └── _containers/wishlist-results/
├── _states/wishlist.state.ts        # 검색·찜 두 페이지가 함께 쓰는 찜 목록
├── _components/
│   ├── gnb/                         # 상단 메뉴
│   ├── book-item/                   # 접힌 행과 아코디언, 두 페이지 공용
│   └── ui/                          # button, input, select, empty-state, scroll-trigger 등
├── _apis/
│   ├── kakao/                       # API 클라이언트, 책 검색 요청과 타입
│   └── storage/                     # 검색 기록과 찜 목록 저장
└── _utils/                          # 환경 변수 검사, 가격 표시
```

- **`book-search.query.ts`:** 검색 조건을 쿼리 키 `['books', 'search', { query, target, sort }]`로 묶고, 응답의 `is_end`로 다음 페이지 여부를 정합니다.
- **`book-item`:** 검색 결과와 찜 목록이 같은 행 컴포넌트를 씁니다. 할인가가 없으면 원가만 보여 줍니다.
- **`search-history.state.ts`:** 최근 검색어를 최대 8개로 유지하고, 넘치면 가장 오래된 기록부터 지웁니다.

## 4. 라이브러리 선택 이유

| 라이브러리 | 이유 |
| --- | --- |
| Vite | 설정이 적고 개발 서버가 빠릅니다 |
| TanStack Query v5 | 필수 스택. 캐시, 무한 스크롤, 로딩·에러 상태를 한 곳에서 다룹니다 |
| React Router | 도서 검색과 내가 찜한 책 두 화면을 페이지 단위로 나눕니다 |
| Tailwind CSS | 색, 글자 크기, 간격 같은 디자인 토큰을 설정 한 곳에 모읍니다 |
| Fontsource (Noto Sans KR) | 디자인 글꼴을 외부 요청 없이 함께 배포합니다 |
| ESLint, Prettier | 일관된 코드 스타일 |

API 요청은 한 종류뿐이라 HTTP 라이브러리 없이 fetch 기반의 얇은 클라이언트로 처리했습니다.

## 5. 강조하고 싶은 기능

- **URL로 관리하는 검색 조건:** 검색어와 상세 조건을 쿼리스트링에 두어 새로고침, 뒤로 가기, 링크 공유가 그대로 됩니다. 조건이 한 벌뿐이라 전체 검색과 상세 검색이 동시에 걸리지 않습니다.
- **오프라인에서도 멈추지 않는 화면:** React Query는 기본적으로 오프라인에서 요청을 멈춰 로딩 화면이 계속됩니다. `networkMode: 'always'`로 바꿔 에러 문구와 다시 시도 버튼을 보여 줍니다.
- **무한 스크롤:** 결과를 10개씩 이어서 불러와, 페이지를 옮기지 않고 훑어볼 수 있습니다. 마지막 페이지에서는 요청을 멈춥니다.
- **재사용 가능한 컴포넌트:** 책 행, 버튼, 입력창, 빈 상태를 props만으로 동작하게 만들어 두 화면에서 같이 씁니다.
- **서버 상태와 클라이언트 상태 분리:** 검색 결과는 React Query가, 검색 기록과 찜 목록은 localStorage 기반 상태가 맡습니다.
- **성능:** 같은 검색어는 캐시에서 바로 보여 주고(staleTime), 검색어가 바뀔 때 화면 깜빡임을 줄이며(placeholderData), 표지 이미지는 늦게 불러옵니다(loading="lazy").

## 6. AI 활용 방식

Claude Code(Claude Opus 5.6)로 스펙을 먼저 정하고 그 기준에 맞춰 구현하는 방식으로 진행했습니다.

1. **스펙:** 과제 안내문과 피그마를 바탕으로 요구사항, 완료 기준, 기술 스택, 폴더 구조를 [spec.md](specs/001-book-search/spec.md)로 정리했습니다.
2. **계획과 작업 분리:** 스펙을 기준으로 [plan.md](specs/001-book-search/plan.md)와 [tasks.md](specs/001-book-search/tasks.md)를 만들어 작업을 나눴습니다.
3. **구현:** 메인 세션이 전체 흐름을 관리하고, 하위 에이전트가 나눈 작업을 수행했습니다.
4. **디자인:** 피그마의 색상과 글꼴을 디자인 토큰으로 옮기고, 공통 UI 컴포넌트를 만들어 화면을 구성했습니다.
5. **검증:** 실제 카카오 API 키로 주요 기능을 브라우저에서 확인하고, 피그마 6개 화면과 대조했습니다.

## 디자인에 명시되지 않아 직접 정한 부분

- **목록 불러오기:** 페이지당 10개를 무한 스크롤로 이어서 불러옵니다.
- **찜 목록 순서:** 최근에 찜한 책이 위에 옵니다.
- **API 키:** 과제 안내대로 `.env`로 저장소 노출을 막았습니다. 다만 Vite 환경 변수는 빌드 결과에 포함되어 브라우저에서 보일 수 있어, 실제 서비스라면 서버 프록시를 두는 것이 맞습니다.
