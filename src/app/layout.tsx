import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import DynamicFavicon from "@/components/DynamicFavicon";
import { headers, cookies } from "next/headers";
import { defaultLanguage, Language } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Next.js로 만든 저의 첫 포트폴리오 사이트입니다.",
  // 검색 엔진에 안 나오게 설정
  robots: "noindex, nofollow",
  openGraph: {
    title: "My Portfolio",
    description: "Next.js와 Tailwind CSS 공부용 페이지",
    url: "https://nuancevisual.com",
    siteName: "My Portfolio",
    images: ["/icon.png"],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Portfolio",
    description: "Next.js와 Tailwind CSS 공부용 페이지",
    images: ["/icon.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const cookieStore = await cookies();

  // 언어 설정 가져오기
  const locale = (headerList.get('x-next-locale') || cookieStore.get('NEXT_LOCALE')?.value || defaultLanguage) as Language;
  const region = headerList.get('x-visitor-region') || 'unknown';

  return (
    <html lang={locale}>
      <body
        className={`antialiased font-sans bg-black text-white selection:bg-white selection:text-black`}
      >
        <LanguageProvider initialStatus="operational" initialLanguage={locale}>
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
          <CookieBanner region={region} />
          <DynamicFavicon />
        </LanguageProvider>
      </body>
    </html>
  );
}
