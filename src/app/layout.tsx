import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { siteConfig } from "@/config/siteConfig";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  serviceType: "AI-контент-завод — автоматизированное производство видеоконтента",
  areaServed: "RU",
  availableLanguage: "Russian",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`if (location.hostname === "ai-content-zavod.vercel.app") {
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j=0;j<document.scripts.length;j++) {
                if (document.scripts[j].src===r) return;
              }
              k=e.createElement(t);a=e.getElementsByTagName(t)[0];
              k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
            })(window,document,"script","https://mc.yandex.ru/metrika/tag.js?id=114799748","ym");
            window.ym(114799748,"init",{accurateTrackBounce:true});
          }`}
        </Script>
      </body>
    </html>
  );
}
