import "server-only";
import axios from "axios";

/**
 * Unsplash API 클라이언트.
 * 액세스 키를 쓰므로 서버에서만 사용한다. (NEXT_PUBLIC_ 접두사가 없어 클라이언트 번들에도 들어가지 않음)
 */
export const unsplashClient = axios.create({
  baseURL: "https://api.unsplash.com",
  timeout: 3000,
  headers: {
    Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
    "Accept-Version": "v1",
  },
});
