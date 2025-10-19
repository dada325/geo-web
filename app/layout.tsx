import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "GEO AI - 掌握品牌在 AI 搜索中的真实表现",
  description: "实时监测品牌在 20+ AI 平台的曝光表现，洞察竞品动态。基于数据优化内容策略，抢占 AI 时代的流量入口。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <Script id="material-importmap" strategy="beforeInteractive">
          {`
            if (!document.querySelector('script[type="importmap"]')) {
              const importMap = document.createElement('script');
              importMap.type = 'importmap';
              importMap.textContent = JSON.stringify({
                imports: {
                  '@material/web/': 'https://esm.run/@material/web/'
                }
              });
              document.head.appendChild(importMap);
            }
          `}
        </Script>
      </head>
      <body
        className={`${roboto.variable} ${robotoMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
