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
  title: "Farmland Intelligence Studio",
  description:
    "A cinematic dashboard for the Kitchen Raw Materials API — inventory that feels alive.",
  metadataBase: new URL("https://farmland.example"),
  openGraph: {
    title: "Farmland • Kitchen Inventory Experience",
    description:
      "A high-fidelity Next.js + FastAPI experience with live analytics, animations, and storytelling UI.",
    url: "https://farmland.example",
    siteName: "Farmland",
    images: [
      {
        url: "https://images.unsplash.com/photo-1471194402529-8e0f5a675de6?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Farmland dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farmland Inventory Studio",
    description: "Showcasing a refined CRUD experience for the Kitchen Raw Materials API.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="hero-glow" />
          <div className="noise-layer" />
        </div>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
