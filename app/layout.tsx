import { getLocale } from "@/lib/i18n/server";
import { LanguageProvider } from "@/components/i18n/language-provider";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./dark-preview.css";

// Visual style v2 — Inter throughout (as on elevenlabs.io); the optical-size
// axis gives the large headings the tighter "display" cut.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Mandy ZhangMan — Brand Designer",
  description: "Mandy ZhangMan's portfolio for brand design, IP and visual identity.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html data-theme="dark" lang={locale === "en" ? "en" : "zh-CN"} className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col"><LanguageProvider locale={locale}>{children}</LanguageProvider></body>
    </html>
  );
}
