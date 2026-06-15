import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { dictionaries } from "@/i18n/translations";
import { defaultLang, dirOf } from "@/i18n/config";
import { LanguageProvider } from "@/i18n/LanguageProvider";

const arabic = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

const defaultDict = dictionaries[defaultLang];

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${defaultDict.hero.role}`,
  description: defaultDict.hero.subline,
  openGraph: {
    title: `${siteConfig.name} — ${defaultDict.hero.role}`,
    description: defaultDict.hero.subline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={defaultLang} dir={dirOf(defaultLang)} className={arabic.variable}>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
