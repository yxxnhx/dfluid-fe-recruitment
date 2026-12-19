import {
  PHOTO_WIDTHS,
  UNSPLASH_SITE_ORIGIN,
} from "../constants/photo.constants";
import type { BackgroundPhoto } from "../types/photo.type";
import { photoSrc, withReferral } from "../utils/photo.utils";

/** 배경 사진과 출처 표기. Unsplash 가이드라인에 따라 사진을 쓸 때는 항상 출처를 함께 보여준다 */
export function PhotoWithCredit({ photo }: { photo: BackgroundPhoto }) {
  return (
    <>
      {/*
       * next/image 대신 img를 쓴 이유:
       * Unsplash는 images.unsplash.com URL을 직접 사용(hotlink)하도록 요구하고, CDN이 크기 변환을 해준다.
       * next/image 최적화를 거치면 우리 서버를 통해 다시 내려주게 된다.
       */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoSrc(photo, 1680)}
        srcSet={PHOTO_WIDTHS.map((w) => `${photoSrc(photo, w)} ${w}w`).join(
          ", ",
        )}
        sizes="100vw"
        alt="" // 장식용 배경이라 스크린 리더에서 읽지 않음
        fetchPriority="high"
        decoding="sync" // 브라우저에 캐시된 사진이 나머지 화면보다 한 박자 늦게 그려지지 않게 함
        className="absolute inset-0 size-full object-cover object-center"
      />
      <p className="absolute right-16 bottom-12 z-10 typo-caption text-on-image-sub">
        Photo by{" "}
        <a
          href={withReferral(photo.authorUrl)}
          className="underline hover:text-on-image"
        >
          {photo.author}
        </a>{" "}
        on{" "}
        <a
          href={withReferral(UNSPLASH_SITE_ORIGIN)}
          className="underline hover:text-on-image"
        >
          Unsplash
        </a>
      </p>
    </>
  );
}
