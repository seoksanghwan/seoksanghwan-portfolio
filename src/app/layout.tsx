import { getServiceLogYear } from '@/lib/consts/service-log';
import './globals.css';
import React from 'react';
import Script from 'next/script';
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from '@/components/common/Navigation';

const GA_MEASUREMENT_ID = 'G-2FX7BTVKDE';
const SITE_URL = 'https://seoksanghwan-portfolio.vercel.app';

export const metadata: Metadata = {
  title: "석상환 | 프론트엔드 개발자 포트폴리오",
  description: "프론트엔드 개발자 석상환의 포트폴리오입니다.",
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
  verification: process.env.VERCEL_ENV === 'production' ? { google: 'LwYiTS6QN27QsVsLTKlzNCgYn_I-i6lIWYt3xQe2u3g' } : undefined,
  openGraph: {
    title: "석상환 | 프론트엔드 개발자 포트폴리오",
    description: "프론트엔드 개발자 석상환의 포트폴리오입니다.",
    type: "website",
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/images/realme.png`, width: 1200, height: 630, alt: "석상환 포트폴리오" }],
  },
};

const isPreview = process.env.VERCEL_ENV === 'preview';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {!isPreview && <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        </>}
        <a className="skip-link" href="#main-content">본문 바로가기</a>
        <div className="site-shell">
          <Navigation logYear={getServiceLogYear()} />
          <main id="main-content" className="site-main">{children}</main>
        </div>
        {!isPreview && <Analytics />}
      </body>
    </html>
  );
}
