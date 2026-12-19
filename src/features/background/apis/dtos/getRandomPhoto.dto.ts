/** 랜덤 사진 조회 응답 DTO (사용하는 필드만 정의) */
export interface GetRandomPhotoResponseDto {
  id: string;
  urls: { raw: string };
  user: { name: string; links: { html: string } };
  links: { download_location: string };
}
