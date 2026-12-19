import { shuffle } from "./shuffle";

describe("shuffle", () => {
  const items = [1, 2, 3, 4, 5];

  it("원소가 빠지거나 늘지 않는다", () => {
    const result = shuffle(items);

    expect(result).toHaveLength(items.length);
    expect([...result].sort()).toEqual([...items].sort());
  });

  it("원본 배열을 바꾸지 않는다", () => {
    const original = [...items];
    shuffle(items);

    expect(items).toEqual(original);
  });

  it("같은 난수가 들어오면 같은 순서를 돌려준다", () => {
    const random = () => 0;

    expect(shuffle(items, random)).toEqual(shuffle(items, random));
    expect(shuffle(items, random)).toEqual([2, 3, 4, 5, 1]);
  });

  it("빈 배열과 원소 하나도 처리한다", () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle([1])).toEqual([1]);
  });
});
