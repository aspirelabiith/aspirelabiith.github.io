import { Figtree } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import { StructuredData } from "@/components/structured-data";
import { ROOT_METADATA } from "@/lib/metadata";

import "@/app/globals.css";

/* One smooth, rounded humanist sans for headings and text. */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata = ROOT_METADATA;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body
        className={`${figtree.variable} min-h-screen flex flex-col font-sans antialiased`}
      >
        <ThemeProvider>
          <MotionProvider>
            <Navigation />
            <main className="grow">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
