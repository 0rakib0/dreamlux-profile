
import { Geist, Geist_Mono, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import FooterSec from "@/components/shared/Footer";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DreamLux Furnished",
  description: "DreamLux Furnished - Custom Furniture",
  icons: {
    icon: "/DRM Update Logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" data-theme="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${hindSiliguri.className} antialiased bg-[#F5F7F6]`}
      >
        <Navbar />
        <main>{children}</main>
        <FooterSec />
      </body>
    </html>
  );
}
