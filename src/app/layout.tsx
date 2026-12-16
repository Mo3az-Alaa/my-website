import type { Metadata, Viewport } from "next";
import { Cairo, Chakra_Petch, Tajawal } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { ServerStatusProvider } from "@/components/ServerStatusProvider";
import "./globals.css";

// Same font stack as kayancfw.com
const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});
const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kayancfw.com"),
  title: { default: "كيان | سيرفر KAYAN CFW", template: "%s | KAYAN CFW" },
  description: "سيرفر كيان (KAYAN CFW) — سيرفر حياة واقعية FiveM. حالة السيرفر المباشرة وستريمرز كيان على Kick.",
  icons: { icon: [{ url: "/logo.webp", type: "image/webp" }, { url: "/logo.png" }], apple: "/logo.png" },
  openGraph: { title: "KAYAN CFW", images: ["/logo.png"], locale: "ar" },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${cairo.variable} ${chakra.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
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
