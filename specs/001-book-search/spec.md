# 도서 검색 사전과제 구현 스펙

2026년 12월 25일 · 천이수

**feature:** 001 · **slug:** book-search · **prefix:** BK · **status:** in-progress · **마감:** 2026-12-26

카카오 다음 책 검색 API로 책을 찾아보는 웹 앱을 과제 피그마 디자인대로 만든다. 필수 기술은 React, TypeScript, React Query이고, 결과물은 공개 GitHub 저장소와 README로 제출한다. 평가 기준은 UI 구현력과 재사용 가능한 컴포넌트 설계, 코드 가독성과 유지보수성, 상태 관리와 API 연동, 성능 최적화다.

## 결정 필요 목록

- **BK-Q-001 목록 불러오기 방식:** 피그마에는 페이지당 10개라고만 적혀 있다. 기본안: 무한 스크롤(useInfiniteQuery, size 10).
- **BK-Q-002 API 키 노출:** Vite 환경 변수는 빌드 결과에 포함되어 브라우저에서 보인다. 기본안: 과제 안내대로 .env와 .gitignore로 저장소 노출만 막고, 이 한계와 개선안(서버 프록시)을 README에 적는다.
- **BK-Q-003 찜 목록 순서:** 피그마에 순서가 적혀 있지 않다. 기본안: 최근에 찜한 책이 위에 온다. 피그마 유의사항대로 명시되지 않은 부분은 지원자 판단으로 정하고 README에 적는다.

## 기술 스택

| 영역 | 선택 | 이유 |
| --- | --- | --- |
| 빌드 | Vite, React, TypeScript(strict) | 설정이 적고 개발 서버가 빠르다 |
| 서버 상태 | TanStack Query v5 | 필수 스택. 캐시, 무한 스크롤, 로딩·에러 상태를 한 곳에서 다룬다 |
| 라우팅 | React Router | 화면이 둘 이상일 때 페이지 단위로 나눈다 |
| 스타일 | Tailwind CSS | 색, 글자 크기, 간격 같은 디자인 토큰을 설정 한 곳에 모은다 |
| HTTP | fetch 기반 얇은 클라이언트 | 요청이 한 종류라 추가 의존성이 필요 없다 |
| 코드 품질 | ESLint, Prettier | 일관된 스타일 |
| 배포 | Vercel | 평가자가 바로 실행해 볼 수 있는 링크 |

## 아키텍처 (FLA)

Fractal Layered Architecture를 따른다. 레이어는 한 방향으로만 참조한다.

`_pages → _containers → _states → _components → _apis → _utils`

- 하위 레이어는 상위 레이어를 참조하지 않는다.
- 한 기능에만 쓰는 모듈은 그 기능 아래 중첩 레이어에 두고, 두 곳 이상에서 쓰이면 위로 올린다.
- 파일과 폴더는 kebab-case, 레이어 폴더는 `_` 접두사를 쓴다. 필요하면 `.type.ts`, `.request.ts`, `.query.ts`, `.test.ts` 접미사로 나눈다.

```
src/
├── main.tsx                         # 진입점, QueryClientProvider, Router
├── _pages/
│   ├── search/
│   │   ├── search.tsx               # 라우트, URL 검색 조건 동기화
│   │   └── _containers/
│   │       ├── search-form/         # 전체 검색, 검색 기록, 상세 검색 팝업
│   │       │   ├── search-form.tsx
│   │       │   ├── _states/
│   │       │   │   └── search-history.state.ts   # 최대 8개, 오래된 순 삭제
│   │       │   └── _components/
│   │       │       ├── search-input/
│   │       │       ├── history-list/
│   │       │       └── detail-search-popover/
│   │       └── book-results/
│   │           ├── book-results.tsx  # 로딩·에러·빈 결과·성공 분기
│   │           └── _states/
│   │               └── book-search.query.ts      # useInfiniteQuery, 쿼리 키
│   └── wishlist/
│       ├── wishlist.tsx
│       └── _containers/
│           └── wishlist-results/
├── _states/
│   └── wishlist.state.ts            # 검색·찜 두 페이지가 함께 쓰는 찜 목록
├── _components/
│   ├── gnb/                         # 상단 메뉴
│   ├── book-item/                   # 접힌 행과 아코디언, 두 페이지 공용
│   └── ui/                          # button, input, select, empty-state, spinner
├── _apis/
│   ├── kakao/
│   │   ├── kakao-client.ts          # 기본 주소, 인증 헤더
│   │   ├── book.request.ts          # 책 검색 요청
│   │   └── book.type.ts             # 요청·응답 타입
│   └── storage/
│       └── local-storage.ts         # 검색 기록과 찜 목록 저장
└── _utils/
    ├── env.ts                       # 환경 변수 검사
    └── format-price.ts
```

| 레이어 | 이 앱에서 맡는 일 |
| --- | --- |
| \_pages | 라우트, URL 검색어 읽기·쓰기, 기능 조립 |
| \_containers | 로딩, 빈 결과, 에러, 성공에 따라 화면 분기 |
| \_states | 쿼리 훅, 쿼리 키, 다음 페이지 계산 같은 규칙 |
| \_components | props만으로 그리는 화면 조각 |
| \_apis | 카카오 API 호출과 응답 타입 |
| \_utils | 가격 표시, 환경 변수 검사 같은 독립 함수 |

## API 연동

카카오 다음 검색의 책 검색을 쓴다.

- **요청:** `GET https://dapi.kakao.com/v3/search/book`
- **인증:** 헤더 `Authorization: KakaoAK ${REST_API_KEY}`
- **키 위치:** `.env`의 `VITE_KAKAO_REST_API_KEY`, 저장소에는 `.env.example`만 둔다.

| 파라미터 | 값 |
| --- | --- |
| query | 검색어 (필수) |
| sort | accuracy(기본), latest |
| page | 1\~50, 기본 1 |
| size | 1\~50, 기본 10 |
| target | title, isbn, publisher, person |

- **쓰는 응답 값:** meta의 total\_count, is\_end와 documents의 title, authors, publisher, thumbnail, price, sale\_price, url, contents, isbn
- **쿼리 키:** `['books', 'search', { query, target, sort }]`
- **다음 페이지:** `is_end`가 true이거나 page가 50이면 멈추고, 아니면 page + 1을 요청한다.

## 요구사항

- **BK-FR-001 공통 레이아웃:** 상단에 서비스 이름과 "도서 검색", "내가 찜한 책" 메뉴를 두고, 지금 화면의 메뉴에 밑줄을 긋는다.
- **BK-FR-002 전체 검색:** placeholder는 "검색어를 입력하세요"이고 Enter로 검색한다. 앞뒤 공백을 지우고 빈 검색어는 요청하지 않는다. 결과 위에 "도서 검색 결과 총 N건"을 표시한다.
- **BK-FR-003 검색 기록:** 입력창을 누르면 최근 검색어가 아래로 펼쳐진다. 최대 8개를 저장하고 넘으면 오래된 것부터 지운다. 항목별 X로 지우고, 항목을 누르면 그 검색어로 검색한다. 브라우저를 다시 열어도 유지한다(localStorage).
- **BK-FR-004 상세 검색:** "상세검색" 버튼을 누르면 버튼 아래에 팝업이 열린다. 조건 셀렉트(제목, 저자명, 출판사 = target title, person, publisher)와 검색어를 넣고 "검색하기"를 누르면 팝업이 닫히며 그 조건으로 검색한다. 전체 검색과 상세 검색은 동시에 걸 수 없다. 상세 검색을 하면 전체 검색어가 비워지고, 전체 검색을 하면 상세 조건이 초기화된다.
- **BK-FR-005 결과 목록:** 접힌 행은 표지, 제목, 저자, 가격, "구매하기", "상세보기"를 보여 준다. 10개씩 불러온다(BK-Q-001).
- **BK-FR-006 상세보기:** "상세보기"를 누르면 그 행이 아코디언으로 펼쳐져 큰 표지, 책 소개, 원가(취소선)와 할인가, "구매하기"를 보여 준다. 할인가가 없으면 할인가 줄을 숨기고 원가만 보인다. 다시 누르면 접힌다.
- **BK-FR-007 구매하기:** 새 탭으로 그 책의 상세 페이지(응답의 url)를 연다.
- **BK-FR-008 찜하기:** 펼친 행 표지의 하트로 찜하고 해제한다. 찜한 시점의 책 데이터를 저장하므로 API 최신 값과 다를 수 있다. 브라우저를 다시 열어도 유지한다(localStorage).
- **BK-FR-009 내가 찜한 책:** 찜한 책을 검색 결과와 같은 행 모양으로 "찜한 책 총 N건"과 함께 10개씩 보여 준다.
- **BK-FR-010 상태 화면:** 첫 로딩, 다음 페이지 로딩, 에러(다시 시도 버튼), 검색 결과 없음, 찜 없음("찜한 책이 없습니다."와 책 아이콘), 표지가 없을 때의 대체 이미지를 보여 준다.

## 비기능 요구사항

- **BK-NFR-001 성능:** staleTime으로 같은 검색어 재요청을 막고, placeholderData로 검색어가 바뀔 때 화면 깜빡임을 줄인다. 표지는 `loading="lazy"`로 늦게 불러오고, 목록 아이템은 필요할 때만 memo한다. 라우트 단위로 코드를 나눈다.
- **BK-NFR-002 재사용성:** 공통 UI는 `_components/ui`에 두고 props만으로 동작하게 만든다.
- **BK-NFR-003 접근성:** 표지 이미지 alt, 버튼 이름, 키보드만으로 검색할 수 있게 한다.
- **BK-NFR-004 보안:** `.env`는 `.gitignore`에 넣고 git 기록에 한 번도 들어가지 않게 한다.

## 완료 기준

- **BK-AC-001 (BK-FR-002, 005, 006):** 검색하면 결과와 총 개수가 보이고, 목록 끝에서 다음 10개가 이어지며 마지막 페이지에서 멈춘다. 상세보기로 펼치고 접을 수 있고, 할인가가 없는 책은 원가만 보인다.
- **BK-AC-002 (BK-FR-003):** 9번째 검색어를 넣으면 가장 오래된 기록이 사라진다. 새로고침과 브라우저 재시작 후에도 기록이 남는다.
- **BK-AC-003 (BK-FR-004):** 상세 검색 후 전체 검색어가 비워지고, 전체 검색 후 상세 조건이 초기화된다.
- **BK-AC-004 (BK-FR-008, 009):** 찜한 책이 내가 찜한 책 화면에 총 개수와 함께 보이고, 해제하면 바로 빠지며, 브라우저 재시작 후에도 남는다.
- **BK-AC-005 (BK-FR-010):** 결과가 없는 검색어, 네트워크 끊김, 빈 찜 목록에서 각 상태 화면이 보이고, 다시 시도로 복구된다.
- **BK-AC-006 (BK-NFR-004):** 저장소 전체 기록에 `.env`와 키 값이 없고 `.env.example`만 있다.
- **BK-AC-007:** 새로 클론한 폴더에서 README 순서대로 설치하고 실행된다. 타입 검사와 lint 에러가 0이다.
- **BK-AC-008:** README에 프로젝트 개요, 실행 방법과 환경 설정, 폴더 구조와 주요 코드 설명, 라이브러리 선택 이유, 강조하고 싶은 기능이 모두 있다.

## 범위 밖

- 서버 프록시로 API 키 숨기기 (README에 개선안으로만 적는다)
- 전체 테스트 코드 (시간이 남으면 응답 변환 함수 단위 테스트만)
- 화면 전환 애니메이션

## 제출물

- 공개 GitHub 저장소
- README (BK-AC-005의 다섯 항목)
- 배포 링크 (Vercel)
