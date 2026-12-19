import type { GetRandomPhotoResponseDto } from "../apis/dtos/getRandomPhoto.dto";
import {
  PHOTO_QUALITY,
  UNSPLASH_IMAGE_ORIGIN,
  UNSPLASH_SITE_ORIGIN,
} from "../constants/photo.constants";
import type { BackgroundPhoto } from "../types/photo.type";

/** API 응답(DTO)을 화면용 타입으로 변환 */
export function toBackgroundPhoto(
  dto: GetRandomPhotoResponseDto,
): BackgroundPhoto {
  return {
    id: dto.id,
    url: dto.urls.raw,
    author: dto.user.name,
    authorUrl: dto.user.links.html,
  };
}

export function serializePhoto(photo: BackgroundPhoto): string {
  return JSON.stringify(photo);
}

/**
 * 쿠키 값을 사진 정보로 바꾼다.
 * 쿠키는 사용자가 바꿀 수 있으므로 형태와 출처를 검사하고, 통과하지 못하면 null을 돌려 새 사진을 받게 한다.
 */
export function parsePhoto(value: string | undefined): BackgroundPhoto | null {
  if (!value) return null;

  try {
    const data: unknown = JSON.parse(value);
    if (typeof data !== "object" || data === null) return null;

    const { id, url, author, authorUrl } = data as Record<string, unknown>;
    if (
      typeof id !== "string" ||
      typeof url !== "string" ||
      typeof author !== "string" ||
      typeof authorUrl !== "string" ||
      !url.startsWith(UNSPLASH_IMAGE_ORIGIN) ||
      !authorUrl.startsWith(UNSPLASH_SITE_ORIGIN)
    ) {
      return null;
    }

    return { id, url, author, authorUrl };
  } catch {
    return null;
  }
}

/** Unsplash CDN(imgix)이 크기·포맷 변환을 해주므로 너비별 URL을 만들어 srcSet으로 사용 */
export function photoSrc(photo: BackgroundPhoto, width: number): string {
  const url = new URL(photo.url);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(PHOTO_QUALITY));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}

/** Unsplash 가이드라인: 작가·Unsplash 링크에 utm 파라미터를 붙여야 함 */
export function withReferral(href: string): string {
  const url = new URL(href);
  url.searchParams.set("utm_source", "dfluid_assignment");
  url.searchParams.set("utm_medium", "referral");
  return url.toString();
}
