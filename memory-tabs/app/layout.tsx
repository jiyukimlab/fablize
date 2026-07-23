import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memory Tabs — 도트 감성 작은 도서관",
  description:
    "오늘 마음에 남은 문장을 책갈피처럼 꽂아 두는 작은 도서관. 내가 어떤 문장에 반응하는 사람인지 아카이브합니다.",
};

export const viewport: Viewport = {
  themeColor: "#EDE4D0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="scanlines">{children}</body>
    </html>
  );
}
