import { Suspense } from "react";
import { fetchNewPhoto, getSavedPhoto } from "../services/getBackgroundPhoto";
import { serializePhoto } from "../utils/photo.utils";
import { PersistPhoto } from "./PersistPhoto";
import { PhotoWithCredit } from "./PhotoWithCredit";

/**
 * 고정 배경 이미지.
 * localStorage는 서버에서 읽을 수 없어 첫 화면에 다른 이미지가 보였다 바뀐다.
 * 쿠키에 저장하면 서버가 처음부터 같은 이미지로 렌더링한다.
 *
 * 저장된 사진은 Suspense 없이 그린다. Suspense 안에 두면 빈 배경이 먼저 보였다가
 * 사진이 끼워져 새로고침할 때마다 깜빡인다. 오래 걸릴 수 있는 첫 방문의 API 호출만 Suspense로 감싼다.
 */
export async function BackgroundImage() {
  const saved = await getSavedPhoto();
  if (saved) return <PhotoWithCredit photo={saved} />;

  return (
    <Suspense fallback={null}>
      <NewPhoto />
    </Suspense>
  );
}

/** 첫 방문: 새 사진을 받아 보여주고 쿠키에 저장한다 */
async function NewPhoto() {
  const photo = await fetchNewPhoto();

  // 사진이 없으면 섹션의 대체 배경색만 보인다
  if (!photo) return null;

  return (
    <>
      <PhotoWithCredit photo={photo} />
      <PersistPhoto value={serializePhoto(photo)} />
    </>
  );
}
