import type { BackgroundPhoto } from "../types/photo.type";
import { parsePhoto, serializePhoto } from "./photo.utils";

const photo: BackgroundPhoto = {
  id: "abc",
  url: "https://images.unsplash.com/photo-123",
  author: "Jane",
  authorUrl: "https://unsplash.com/@jane",
};

const cookieOf = (value: object) => JSON.stringify(value);

describe("parsePhoto", () => {
  it("저장한 사진 정보를 그대로 되살린다", () => {
    expect(parsePhoto(serializePhoto(photo))).toEqual(photo);
  });

  it("쿠키가 없으면 null을 돌려준다", () => {
    expect(parsePhoto(undefined)).toBeNull();
    expect(parsePhoto("")).toBeNull();
  });

  it("JSON이 아니면 null을 돌려준다", () => {
    expect(parsePhoto("not-json")).toBeNull();
    expect(parsePhoto("null")).toBeNull();
  });

  it("필수 값이 빠졌거나 타입이 다르면 null을 돌려준다", () => {
    expect(parsePhoto(cookieOf({ ...photo, id: undefined }))).toBeNull();
    expect(parsePhoto(cookieOf({ ...photo, author: 123 }))).toBeNull();
  });

  it("Unsplash가 아닌 주소를 가리키면 null을 돌려준다", () => {
    expect(
      parsePhoto(cookieOf({ ...photo, url: "https://evil.example.com/a.jpg" })),
    ).toBeNull();
    expect(
      parsePhoto(cookieOf({ ...photo, authorUrl: "javascript:alert(1)" })),
    ).toBeNull();
  });
});
