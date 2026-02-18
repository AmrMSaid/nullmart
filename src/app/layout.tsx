import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { Toaster } from "react-hot-toast";
import MainSessionProvider from "@/providers/MainProvider";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Nullmart",
  description: "Discover Unreal Products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <MainSessionProvider>
          <Toaster />
          <Navbar />
          <div className="container mx-auto p-3">{children}</div>
          <Footer/>
        </MainSessionProvider>
      </body>
    </html>
  );
}
