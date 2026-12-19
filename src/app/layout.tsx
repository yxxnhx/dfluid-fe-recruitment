import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { fontVariables } from "@/styles/fonts";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "디플루이드 과제",
  description: "디플루이드 프론트엔드 과제 전형",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={fontVariables}>
      <body className="min-h-dvh">
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
