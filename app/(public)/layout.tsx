import React from "react";

/**
 * (public) 그룹 전용 레이아웃입니다.
 * 사이드바가 없는 랜딩 페이지용 헤더/푸터를 정의합니다.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. 랜딩 페이지 헤더 */}
      <header className="container z-40 bg-background">
        <div className="flex h-20 items-center justify-between py-6">
          <div className="flex gap-6 md:gap-10">
            <span className="font-bold">CanvasNote</span>
          </div>
          {/* (나중에 여기에 로그인 버튼이 들어옵니다) */}
        </div>
      </header>

      {/* 2. 메인 콘텐츠 (page.tsx가 여기에 렌더링됨) */}
      <main className="flex-1">{children}</main>

      {/* 3. 랜딩 페이지 푸터 */}
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground">
            © {new Date().getFullYear()} CanvasNote.
          </p>
        </div>
      </footer>
    </div>
  );
}
