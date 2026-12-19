import { Exo_2, Montserrat } from "next/font/google";

/*
 * 시안 폰트 정의
 * - 시안에서 쓰는 400·700 굵기만 불러와 폰트 파일 용량을 줄임
 * - variable로 CSS 변수를 만들고, globals.css의 @theme에서 연결해 font-exo / font-montserrat로 사용
 */
export const exo2 = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const montserrat = Montserrat({
  variable: "--font-montserrat-loaded",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/** <html>에 붙여 폰트 CSS 변수를 전역에 등록 */
export const fontVariables = `${exo2.variable} ${montserrat.variable}`;