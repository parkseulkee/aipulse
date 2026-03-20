import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Pulse — AI 트렌드의 흥망성쇠",
  description: "AI 트렌드를 시각화하고, 심층 아티클과 도구 비교로 맥락을 제공합니다.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
