/**
 * 커밋 메시지 규칙
 *
 *   타입: 간단한 요약
 *
 *   - 상세 내용1
 *   - 상세 내용2
 *
 * - 타입: feat, fix, style, refactor, docs, chore, test
 * - 요약은 한글, 명사형으로 끝냄 ("~했습니다", "~합니다" 금지)
 */

const POLITE_ENDING = /(습니다|합니다|했음|해요|했어요)\.?$/;

const config = {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "subject-noun-ending": ({ subject }) => [
          !subject || !POLITE_ENDING.test(subject.trim()),
          '요약은 명사형으로 끝내 주세요. 예: "프로필 카드 랜덤 배치 구현"',
        ],
        "subject-has-korean": ({ subject }) => [
          !subject || /[가-힣]/.test(subject),
          "요약은 한글로 작성해 주세요.",
        ],
      },
    },
  ],
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "style", "refactor", "docs", "chore", "test"],
    ],
    "scope-empty": [2, "always"],
    "subject-case": [0],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 72],
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
    "subject-noun-ending": [2, "always"],
    "subject-has-korean": [2, "always"],
  },
};

export default config;
