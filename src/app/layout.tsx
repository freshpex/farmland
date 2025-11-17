import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/store/provider";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Farmland Inventory Manager",
  description:
    "Manage your kitchen raw materials inventory with real-time tracking, low stock alerts, and supplier management.",
  metadataBase: new URL("https://farmland.example"),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Farmland",
  },
  openGraph: {
    title: "Farmland Inventory Manager",
    description:
      "Track your kitchen raw materials, manage suppliers, and get alerts when stock runs low.",
    url: "https://farmland.example",
    siteName: "Farmland",
    images: [
      {
        url: "https://images.unsplash.com/photo-1471194402529-8e0f5a675de6?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Farmland inventory dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farmland Inventory Manager",
    description: "Track your kitchen raw materials and manage suppliers effortlessly.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#10b981" />
      </head>
      <body
        className={`${display.variable} ${body.variable} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="hero-glow" />
          <div className="noise-layer" />
        </div>
        <StoreProvider>{children}</StoreProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
