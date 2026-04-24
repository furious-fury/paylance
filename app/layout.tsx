import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paylance - Send & Receive Money Instantly",
  description: "Secure, simple, global money transfers. Manage spending, track income, and stay on top of your finances with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
