/** 화면에서 쓰는 배경 사진 정보. Unsplash 응답(DTO)에서 필요한 값만 옮긴다 */
export interface BackgroundPhoto {
  id: string;
  /** images.unsplash.com의 raw URL. 크기·품질 파라미터를 붙여 사용 */
  url: string;
  author: string;
  authorUrl: string;
}
