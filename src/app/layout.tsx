import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mukesh Kannan | AI Engineer & Full Stack Developer",
  description: "AI Engineer, Builder, Researcher, and Problem Solver specializing in machine learning, deep learning, GenAI, and scalable web application development.",
  keywords: ["Mukesh Kannan", "AI Engineer", "Full Stack Developer", "Machine Learning", "Deep Learning", "Generative AI", "RAG Systems", "Next.js", "Portfolio"],
  authors: [{ name: "Mukesh Kannan" }],
  openGraph: {
    title: "Mukesh Kannan | AI Engineer & Full Stack Developer",
    description: "Building Intelligent Systems That Solve Real-World Problems.",
    url: "https://mukeshkannan.vercel.app",
    siteName: "Mukesh Kannan Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mukesh Kannan Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mukesh Kannan | AI Engineer & Full Stack Developer",
    description: "Building Intelligent Systems That Solve Real-World Problems.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
