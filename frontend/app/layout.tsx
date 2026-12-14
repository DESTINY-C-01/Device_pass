import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/lib/auth";
import { AppProvider } from "@/lib/store";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DevicePass — Every device has a story",
  description: "A secure digital passport for device registration, repairs, warranties and maintenance history.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans"><AuthProvider><AppProvider>{children}</AppProvider></AuthProvider></body>
    </html>
  );
}
