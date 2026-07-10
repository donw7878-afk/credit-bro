import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Credit Bro — Fix Your Past. Build Your Future. Bank Daily.",
  description:
    "Credit Bro is a complete Credit Ecosystem — 3-bureau monitoring, a FREE AI-powered dispute engine, and credit-building tools designed to take you from where you are to where you want to be.",
  metadataBase: new URL("https://creditbro.credit"),
  openGraph: {
    title: "Credit Bro — The Complete Credit Ecosystem",
    description:
      "3-bureau monitoring, the FREE Credit Bro Dispute Engine™, and credit-building tools. Fix. Build. Bank.",
    url: "https://creditbro.credit",
    siteName: "Credit Bro",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
