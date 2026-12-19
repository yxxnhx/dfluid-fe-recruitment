/**
 * 커밋 대상 파일에만 검사를 돌려 커밋 속도를 유지한다.
 * ESLint 경고도 실패로 처리해 "ESLint 경고가 없는가?" 규칙을 강제한다.
 */
const config = {
  "*.{ts,tsx,js,mjs}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{css,json,md}": ["prettier --write"],
};

export default config;
