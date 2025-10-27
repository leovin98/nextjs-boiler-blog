import "@/styles/globals.css";
import type { Metadata } from "next";
import { Roboto_Condensed, Open_Sans } from "next/font/google";
import { NextThemeProvider } from "@/components/next-theme-provider";

const robotoCondensed = Roboto_Condensed({
  display: "swap",
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
  weight: ["400"],
});

const openSans = Open_Sans({
  display: "swap",
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "MDX Blog",
  description: "Next.Js Boilerplate MDX Blog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${robotoCondensed.variable} ${openSans.variable} antialiased`}
      >
        <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </NextThemeProvider>
      </body>
    </html>
  );
}
