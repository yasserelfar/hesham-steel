import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Hesham Steel | Industrial Manufacturing", description: "Hesham Steel — Industrial machinery and manufacturing." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
