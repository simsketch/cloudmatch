import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CloudMatch — AWS vs GCP Service Mapper",
  description:
    "Learn the 50+ service mappings between AWS and GCP with interactive flashcards, quizzes, and matching games.",
  openGraph: {
    title: "CloudMatch — AWS vs GCP Service Mapper",
    description:
      "Master cloud service mappings with interactive flashcards, quizzes, and matching games.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CloudMatch — AWS vs GCP Service Mapper",
    description:
      "Master cloud service mappings with interactive flashcards, quizzes, and matching games.",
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
