import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { ServerStatusProvider } from "@/components/ServerStatusProvider";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kayancfw.com"),
  title: { default: "KAYAN CFW | كيان", template: "%s | KAYAN CFW" },
  description: "KAYAN CFW — سيرفر رول بلاي عربي على FiveM. حالة السيرفر والستريمرز المباشرين.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: { title: "KAYAN CFW", images: ["/logo.png"], locale: "ar" },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <LanguageProvider>
          <ServerStatusProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </ServerStatusProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
