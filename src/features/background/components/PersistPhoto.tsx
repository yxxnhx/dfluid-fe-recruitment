"use client";

import { useEffect } from "react";
import {
  PHOTO_COOKIE,
  PHOTO_COOKIE_MAX_AGE,
} from "../constants/photo.constants";

/**
 * 처음 받은 사진 정보를 쿠키에 저장한다.
 * 서버 컴포넌트는 렌더링 중 쿠키를 쓸 수 없어서, 사진을 새로 받았을 때만 이 컴포넌트를 렌더링한다.
 * 다음 요청부터는 서버가 쿠키를 읽어 같은 사진으로 바로 렌더링한다.
 */
export function PersistPhoto({ value }: { value: string }) {
  useEffect(() => {
    document.cookie = [
      `${PHOTO_COOKIE}=${encodeURIComponent(value)}`,
      `Max-Age=${PHOTO_COOKIE_MAX_AGE}`,
      "Path=/",
      "SameSite=Lax",
      location.protocol === "https:" ? "Secure" : "",
    ]
      .filter(Boolean)
      .join("; ");
  }, [value]);

  return null;
}
