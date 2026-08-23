import type { Metadata, Viewport } from "next";
import { ClerkProvider, Show, SignInButton } from "@clerk/nextjs";
import { koKR } from "@clerk/localizations";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI 뉴스 콜렉터",
  description: "해외 AI 뉴스를 한국어로 번역/요약해 보여주는 개인용 뉴스 콜렉터",
};

// 모바일 브라우저 주소창 색도 시스템 테마를 따라가게 한다
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider localization={koKR}>
      <html
        lang="ko"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <Show
            when="signed-in"
            fallback={
              <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-neutral-50 font-sans dark:bg-neutral-950">
                <h1 className="text-2xl font-semibold text-foreground">
                  AI 뉴스 콜렉터
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                  계속하려면 로그인해 주세요.
                </p>
                <SignInButton mode="modal">
                  <button className="flex h-12 items-center justify-center rounded-full bg-indigo-600 px-6 font-medium text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400">
                    로그인
                  </button>
                </SignInButton>
              </div>
            }
          >
            {children}
          </Show>
        </body>
      </html>
    </ClerkProvider>
  );
}
