import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ToolBox — Free Online Tools for Everyone",
  description: "Simple, free tools for everyday tasks. Word counter, password generator, QR code, JSON formatter, and more. No signup needed.",
  keywords: "free online tools, word counter, password generator, QR code generator, JSON formatter, age calculator",
  openGraph: {
    title: "ToolBox — Free Online Tools for Everyone",
    description: "Simple free tools for everyday tasks. No signup, no tracking.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* AdSense script — uncomment when approved
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ToolBox",
              description: "Free online tools for everyone",
              url: "https://toolbox.app",
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          {/* Ad slot — uncomment and add AdSense ins tag when approved
          <div className="ad-slot" style={{ maxWidth: 728, margin: "0 auto" }}>
            <ins className="adsbygoogle" style={{ display: "block" }}
              data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
              data-ad-slot="XXXXXXXXXX"
              data-ad-format="auto"
              data-full-width-responsive="true" />
          </div>
          */}
          <main style={{ minHeight: "calc(100vh - 64px)" }}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
