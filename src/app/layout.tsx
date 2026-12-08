import type { Metadata } from "next";
import { Kedebideri } from "next/font/google";
import { Footer } from "@/presentation/layout/footer";
import { Navbar } from "@/presentation/layout/navbar";
import { site } from "@/shared/config/site";
import "./globals.css";





const kedebideri = Kedebideri({
  variable: "--font-kedebideri",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${kedebideri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
