import type { Metadata } from "next";
import "./globals.css";
// import { AuthProvider } from "@/components/auth-provider"; // (나중에 추가)

export const metadata: Metadata = {
  title: "CanvasNote",
  description: "AI로 당신의 노트를 만화로 만들어보세요.",
};

/**
 * 모든 페이지에 적용되는 최상위 루트 레이아웃입니다.
 * <html>, <body> 태그와 전역 Provider를 포함합니다.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        {/* <AuthProvider> */}
        {children}
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
