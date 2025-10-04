import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import { ToastProvider } from "@/contexts/ToastContext";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "UGReader — Your Ultimate Comic Reader",
  description: "Discover and read amazing comics online. Browse through thousands of comic books, graphic novels, and manga with our immersive reading experience.",
  keywords: "comics, comic books, graphic novels, manga, digital comics, online reading, comic reader",
  authors: [{ name: "UGReader" }],
  creator: "UGReader",
  publisher: "UGReader",
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/logo.svg',
  },
  openGraph: {
    title: "UGReader — Your Ultimate Comic Reader",
    description: "Discover and read amazing comics online with our immersive reading experience",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "UGReader — Your Ultimate Comic Reader",
    description: "Discover and read amazing comics online with our immersive reading experience",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <ToastProvider>
          <CartProvider>
            <Header />
            {/* Register SW for local cart & orders storage */}
            <ServiceWorkerRegistrar />
            {children}
          </CartProvider>
        </ToastProvider>
        <Analytics />
        <VisualEditsMessenger />
      </body>
    </html>
  );
}