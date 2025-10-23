// import { LoginButton } from "@/components/login-button"; // (나중에 추가)

/**
 * 앱의 메인 랜딩 페이지입니다. (URL: /)
 * (public) 레이아웃 안쪽에 렌더링됩니다.
 */
export default function LandingPage() {
  return (
    <section className="container grid items-center justify-center gap-6 pb-8 pt-6 md:py-10">
      {/* "Hero" 섹션 */}
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-6xl">
          당신의 아이디어를
          <br className="hidden sm:inline" />
          <span className="text-primary"> AI 만화</span>로.
        </h1>
        <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
          AI가 당신의 노트를 분석하여 멋진 만화 컷으로 자동 생성해 드립니다.
          지금 바로 시작해 보세요.
        </p>
      </div>

      {/* 로그인 버튼이 들어갈 자리 */}
      <div className="flex w-full items-center justify-center space-x-4">
        {/* <LoginButton /> */}
        <div className="p-4 border rounded-md bg-muted text-muted-foreground">
          (나중에 여기에 Google 로그인 버튼이 표시됩니다)
        </div>
      </div>
    </section>
  );
}
