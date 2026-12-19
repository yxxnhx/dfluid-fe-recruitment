import "server-only";
import { cookies } from "next/headers";
import { after } from "next/server";
import {
  getRandomPhotoApi,
  trackPhotoDownloadApi,
} from "../apis/background.api";
import { PHOTO_COOKIE } from "../constants/photo.constants";
import type { BackgroundPhoto } from "../types/photo.type";
import { parsePhoto, toBackgroundPhoto } from "../utils/photo.utils";

type BackgroundPhotoResult = {
  photo: BackgroundPhoto | null;
  /** 새로 받은 사진이면 true. 이때만 쿠키에 저장한다 */
  isNew: boolean;
};

/**
 * 배경 사진을 정한다.
 * - 쿠키에 저장된 사진이 있으면 그대로 쓴다. (API 호출 없음 → 시간당 50회 제한 절약)
 * - 없으면 Unsplash에서 새로 받는다.
 * - 키가 없거나 요청이 실패·지연되면 null을 돌려 대체 배경을 보여주고, 저장하지 않아 다음 방문 때 다시 시도한다.
 */
export async function getBackgroundPhoto(): Promise<BackgroundPhotoResult> {
  const saved = parsePhoto((await cookies()).get(PHOTO_COOKIE)?.value);
  if (saved) return { photo: saved, isNew: false };

  if (!process.env.UNSPLASH_ACCESS_KEY) return { photo: null, isNew: false };

  try {
    const dto = await getRandomPhotoApi();
    // 응답을 보낸 뒤 실행해 화면을 늦추지 않는다. 실패해도 화면에는 영향 없음.
    // 그냥 await 없이 호출하면 서버리스 환경에서 응답 직후 요청이 끊길 수 있어 after를 쓴다.
    after(() =>
      trackPhotoDownloadApi(dto.links.download_location).catch(() => {}),
    );
    return { photo: toBackgroundPhoto(dto), isNew: true };
  } catch {
    return { photo: null, isNew: false };
  }
}
