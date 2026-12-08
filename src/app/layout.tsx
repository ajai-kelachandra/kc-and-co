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
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "KC AND CO.",
    "independent technology studio",
    "digital products",
    "software engineering",
    "product design",
    "digital experiences",
    "AI and automation",
  ],
  applicationName: site.name,
  openGraph: {
    title: site.name,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: site.name,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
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
