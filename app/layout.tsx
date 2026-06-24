import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "DigiVector Hub | Embroidery Digitizing & Vector Art",
    template: "%s | DigiVector Hub",
  },
  description:
    "Professional embroidery digitizing, vector art conversion, and custom patches. USA-based studio with 24-hour turnaround, all machine formats, and free revisions. Embroidery from $1 per 1,000 stitches · vector art from $10.",
  keywords: [
    "embroidery digitizing",
    "vector art conversion",
    "custom patches",
    "DST files",
    "logo digitizing",
    "DigiVector Hub",
  ],
  openGraph: {
    title: "DigiVector Hub | Embroidery Digitizing & Vector Art",
    description:
      "Professional embroidery digitizing, vector art conversion, and custom patches. 24-hour turnaround, all machine formats, free revisions.",
    siteName: "DigiVector Hub",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-hidden font-body">
        <Navbar />
        <div id="main-content" className="flex-1 w-full">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
