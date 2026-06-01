import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingElements from "@/components/layout/FloatingElements";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gravity Classes — Best IIT-JEE | NEET | Foundation Coaching in Lucknow",
  description:
    "Gravity Classes Lucknow — 10+ years of excellence in IIT-JEE, NEET & Foundation coaching. 5000+ JEE selections, 4500+ NEET selections. Join Lucknow's most trusted coaching institute.",
  keywords:
    "IIT-JEE coaching Lucknow, NEET coaching Lucknow, best JEE coaching, medical coaching, foundation coaching, Gravity Classes",
  openGraph: {
    title: "Gravity Classes — Best IIT-JEE | NEET | Foundation Coaching in Lucknow",
    description:
      "Lucknow's most trusted coaching institute with 5000+ JEE and 4500+ NEET selections.",
    images: ["https://gravityclasses.org/wp-content/uploads/2023/11/logo-gravity.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <TopBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingElements />
      </body>
    </html>
  );
}
