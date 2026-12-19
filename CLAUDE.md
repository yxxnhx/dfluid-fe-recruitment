# Claude Code Guidelines

디플루이드 프론트엔드 과제 프로젝트. 요구사항 4개(프로필 카드 랜덤 배치, 배경 이미지 고정, 뉴스레터 구독 폼, 카드 데이터와 필터)를 구현한다.

## 절대 금지 사항

### 이모지 사용 금지

코드 파일(.ts, .tsx, .js, .mjs, .css)과 주석, 변수명·함수명에 이모지를 쓰지 않는다. 의도는 텍스트와 이름으로 표현한다.

```typescript
// 잘못된 예
const isValid = true; // ✅ 검증 완료

// 올바른 예
const isValid = true; // 검증 완료
```

### 개발 서버 실행 금지

개발 서버는 사용자가 직접 관리한다. 포트 충돌과 남는 백그라운드 프로세스를 막기 위해 실행하지 않는다.

- 금지: `yarn dev`, `PORT=3001 yarn dev`, `npm run dev`, `next dev`, `npx next dev`
- 허용: `yarn build`, `yarn lint`, `yarn typecheck`, `yarn format`

### 패키지 매니저

Yarn 1(Classic)만 사용한다. `npm install`로 `package-lock.json`을 만들지 않는다.

## 기술 스택

- Next.js 16 (App Router, Cache Components 사용)
- React 19, TypeScript (strict, `noUncheckedIndexedAccess`)
- Tailwind CSS v4 (CSS `@theme` 설정, `tailwind.config` 없음)
- 상태 관리 라이브러리 없음. 이 규모에서는 컴포넌트 상태와 URL 쿼리로 충분하다고 판단했다.

## 프로젝트 구조

```
src/
  app/                    # 라우트, 레이아웃, globals.css(디자인 토큰)
  features/
    profile-cards/        # 요구사항 1
    background/           # 요구사항 2
    newsletter/           # 요구사항 3
    archive/              # 요구사항 4
  lib/                    # 기능에 속하지 않는 범용 유틸
  styles/fonts.ts         # next/font 정의
docs/
  DECISIONS.md            # 기술적 의사결정 기록
  AI_LOG.md               # AI 사용 기록
```

- 각 기능의 컴포넌트는 `features/<기능>/components/`, 데이터와 순수 함수는 `features/<기능>/` 바로 아래에 둔다.
- 공용 `components/` 폴더는 두지 않는다. 두 곳 이상에서 쓰이게 되면 그때 옮긴다.
- 과도한 분리를 피한다. 한 곳에서만 쓰는 단순 UI는 같은 파일에 둔다.
- `app/` 바깥 폴더라 `_` 접두사는 쓰지 않는다.

## 스타일 규칙

### 디자인 토큰 (`src/app/globals.css`)

시안 기준 폭은 1680px이며 모든 값은 px로 적는다(rem 변환하지 않음).

- 색상: `bg-page`, `text-fg`, `text-fg-body`, `text-link`, `bg-card`, `bg-track`, `border-filter-border`, `bg-overlay`, `text-on-image`, `text-on-image-body`, `text-on-image-sub`, `border-on-image-divider`, `bg-input-bg`, `border-valid`, `border-invalid`
- radius: `rounded-card`(10px), `rounded-input`(7px), `rounded-thumb`(5px)
- 폭: `max-w-content`(1680px), `max-w-form`(500px), `max-w-slider`(408px)
- 기타: `aspect-place`(360:227), `backdrop-blur-input`, `page-container`(공통 컨테이너)

### 타이포그래피

시안의 텍스트 스타일 하나를 `typo-*` 클래스 하나로 쓴다. 폰트·굵기·크기·줄간격·자간을 직접 나열하지 않는다.

| 클래스               | 용도                                  | 스펙                  |
| -------------------- | ------------------------------------- | --------------------- |
| `typo-section-title` | 섹션 제목 (1·3번째)                   | Exo 2 400, 48/72      |
| `typo-heading`       | 카드 제목, 배경 섹션 제목             | Montserrat 700, 24/36 |
| `typo-body`          | 본문                                  | Montserrat 400, 18/30 |
| `typo-link`          | LEARN MORE (대문자 변환 포함)         | Exo 2 700, 18/30      |
| `typo-caption`       | 배경 섹션 보조 문구                   | Montserrat 400, 14/22 |
| `typo-label`         | 뉴스레터 라벨                         | Exo 2 700, 16         |
| `typo-control`       | 입력창, 대륙 필터 탭                  | Exo 2 400, 16         |
| `typo-slider`        | 슬라이더 핸들 숫자                    | Exo 2 400, 14         |
| `typo-place-title`   | 장소 카드 제목행 (제목은 `font-bold`) | Montserrat 400, 16    |
| `typo-place-body`    | 장소 카드 본문 (`line-clamp-6`)       | Montserrat 400, 14    |

자간은 슬라이더 숫자를 제외하고 모두 -0.015em이다.

### 간격

Tailwind v4 기본 스케일(4px 단위)을 쓴다. 이전 프로젝트의 1px 스케일(`p-32` = 32px)이 아니다.

- 120px = `pt-30`, 20px = `gap-5`, 40px = `mt-10`
- 4px로 나누어 떨어지지 않는 값은 `mt-[134px]`처럼 임의값으로 쓴다.

## 코드 규칙

- 경로는 `@/` 절대 경로를 쓴다.
- 파일명: 컴포넌트는 PascalCase(`PlaceCard.tsx`), 유틸·데이터는 camelCase(`filterPlaces.ts`).
- 주석은 "무엇을"보다 "왜"를 적는다. 시안과 다르게 만든 부분은 반드시 이유를 적는다.
- 접근성: 의미에 맞는 태그, 폼 라벨 연결, 키보드 조작, `prefers-reduced-motion` 대응을 유지한다.
- 서버 전용 코드(API 키 사용)는 클라이언트 컴포넌트에서 import하지 않는다.

## 문서화

- 기술적 판단을 내리면 `docs/DECISIONS.md`에 **문제 / 고려한 선택지 / 결정 / 트레이드오프** 형식으로 추가한다.
- AI가 만든 코드에서 틀린 부분이나 사용자가 고친 부분은 `docs/AI_LOG.md`에 기록한다.

## Git 커밋 규칙

커밋 메시지는 `commitlint.config.mjs`로, 코드 품질은 Husky 훅으로 강제된다.

### 형식

```
타입: 간단한 요약

- 상세 내용1
- 상세 내용2

Co-Authored-By: Claude <noreply@anthropic.com>
```

- 타입: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`, `test`
- 요약은 한글, 명사형으로 끝낸다("추가", "구현", "수정", "변경"). "~했습니다", "~합니다" 금지.
- scope(`feat(archive):`)는 쓰지 않는다.
- 본문은 bullet point로 구체적으로 적고, 가능하면 이유(Why)를 포함한다.
- Claude가 작성에 참여한 커밋에는 `Co-Authored-By` 줄을 남긴다. AI 사용 기록과 맞추기 위함이다.

### 커밋 단위

하나의 완성된 기능 단위로 커밋한다.

```
좋은 예
feat: 연도 범위 슬라이더 구현
- 네이티브 range 2개를 겹쳐 키보드·스크린 리더 지원
- 핸들이 겹칠 때 위치에 따라 잡히는 핸들 조정

나쁜 예
feat: 컴포넌트 작성
fix: 오타 수정        (이전 커밋에 amend 또는 다음 커밋에 포함)
feat: 전체 구현        (기능별로 나눠야 함)
```

### Husky 훅

| 훅           | 실행 내용                                    |
| ------------ | -------------------------------------------- |
| `pre-commit` | 커밋 대상 파일만 ESLint(경고 0개) + Prettier |
| `commit-msg` | 커밋 메시지 규칙 검사                        |
| `pre-push`   | 타입 검사 (`yarn typecheck`)                 |

훅을 `--no-verify`로 건너뛰지 않는다. 실패하면 원인을 고친다.

### 커밋 전 체크리스트

- [ ] 하나의 완성된 기능 단위인가?
- [ ] TypeScript/ESLint 오류가 없는가? (`yarn typecheck`, `yarn lint`)
- [ ] 시안과 대조했는가?
- [ ] 결정 사항을 `docs/DECISIONS.md`에 남겼는가?
- [ ] `.env.local` 같은 비밀 파일이 포함되지 않았는가?
