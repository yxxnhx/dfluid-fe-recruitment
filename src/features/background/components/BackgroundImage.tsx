import {
  PHOTO_WIDTHS,
  UNSPLASH_SITE_ORIGIN,
} from "../constants/photo.constants";
import { getBackgroundPhoto } from "../services/getBackgroundPhoto";
import { photoSrc, serializePhoto, withReferral } from "../utils/photo.utils";
import { PersistPhoto } from "./PersistPhoto";

/**
 * 고정 배경 이미지.
 * localStorage는 서버에서 읽을 수 없어 첫 화면에 다른 이미지가 보였다 바뀐다.
 * 쿠키에 저장하면 서버가 처음부터 같은 이미지로 렌더링한다.
 */
export async function BackgroundImage() {
  const { photo, isNew } = await getBackgroundPhoto();

  // 사진이 없으면 섹션의 대체 배경색만 보인다
  if (!photo) return null;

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
      {isNew && <PersistPhoto value={serializePhoto(photo)} />}
    </>
  );
}
