/*
 * 서버(services)와 클라이언트(PersistPhoto)가 함께 쓰는 상수.
 * 클라이언트에서도 import하므로 server-only를 넣지 않는다.
 */

/** 배경 사진 정보를 저장하는 쿠키 이름 */
export const PHOTO_COOKIE = "bg-photo";

/** 쿠키 유지 기간: 1년 */
export const PHOTO_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** 반응형 이미지(srcSet)로 내려줄 너비 */
export const PHOTO_WIDTHS = [640, 1080, 1680, 2400, 3360];

/** 사진 압축 품질 */
export const PHOTO_QUALITY = 50;

export const UNSPLASH_IMAGE_ORIGIN = "https://images.unsplash.com/";
export const UNSPLASH_SITE_ORIGIN = "https://unsplash.com/";
