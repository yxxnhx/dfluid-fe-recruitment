/**
 * Fisher–Yates 셔플. 원본 배열은 바꾸지 않고 섞인 새 배열을 돌려준다.
 *
 * `[...].sort(() => Math.random() - 0.5)`는 정렬 알고리즘에 따라
 * 특정 순서가 더 자주 나오는 편향이 있어 사용하지 않는다.
 *
 * @param random 0 이상 1 미만의 난수를 돌려주는 함수. 테스트에서 고정값을 넣을 수 있게 분리했다.
 */
export function shuffle<T>(
  items: readonly T[],
  random: () => number = Math.random,
): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const current = result[i]!;
    result[i] = result[j]!;
    result[j] = current;
  }

  return result;
}
