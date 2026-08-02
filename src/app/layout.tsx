import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ScrollAnimations } from "@/components/ScrollAnimations";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Recovery Dubai 24",
    default: "Recovery Dubai 24 | 24/7 Car Recovery & Towing Services Dubai",
  },
  description:
    "Recovery Dubai 24 provides fast, reliable 24/7 vehicle breakdown recovery, roadside assistance, accident recovery and towing services across Dubai, UAE.",
  icons: {
    icon: "/favicon.webp",
    apple: "/favicon.webp",
  },
  openGraph: {
    title: "Recovery Dubai 24 | 24/7 Car Recovery & Towing Services Dubai",
    description:
      "Recovery Dubai 24 provides fast, reliable 24/7 vehicle breakdown recovery, roadside assistance, accident recovery and towing services across Dubai, UAE.",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K4QNH4FV');` }} />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>
      <body className="pb-14 antialiased sm:pb-0">
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K4QNH4FV" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        <ScrollAnimations />
        <FloatingButtons />
        {children}
      </body>
    </html>
  );
}
