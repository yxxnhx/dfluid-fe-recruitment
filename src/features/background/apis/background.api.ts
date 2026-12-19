import "server-only";
import type { GetRandomPhotoResponseDto } from "./dtos/getRandomPhoto.dto";
import { unsplashClient } from "./unsplashClient";

/** 랜덤 풍경 사진 1장 조회 */
export async function getRandomPhotoApi(): Promise<GetRandomPhotoResponseDto> {
  const { data } = await unsplashClient.get<GetRandomPhotoResponseDto>(
    "/photos/random",
    {
      params: {
        orientation: "landscape",
        query: "landscape",
        content_filter: "high",
      },
    },
  );
  return data;
}

/**
 * 사진 사용 기록 (Unsplash 가이드라인: 사진을 쓸 때 download 엔드포인트를 호출해야 함)
 * downloadLocation은 전체 URL로 오므로 baseURL 대신 이 주소로 요청하고, 인증 헤더는 그대로 붙는다.
 */
export async function trackPhotoDownloadApi(
  downloadLocation: string,
): Promise<void> {
  await unsplashClient.get(downloadLocation);
}
