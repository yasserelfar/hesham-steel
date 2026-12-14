import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hesham Steel | Industrial Manufacturing",
  description: "Hesham Steel — Industrial machinery and manufacturing.",
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  openGraph: {
    title: "Hesham Steel",
    description: "معدات تصنيع صناعية مصممة لاحتياجات الإنتاج",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
