import type { Metadata } from "next";
import { Lato, Source_Code_Pro, Yrsa } from "next/font/google";
import "./globals.css";

const yrsa = Yrsa({
  variable: "--font-yrsa",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Cheesy Crust Pizza — Handcrafted Artisan Pizza",
  description:
    "Handcrafted artisan pizzas with Samuel, our Gemini 3.5 Flash-Lite customer assistant.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${yrsa.variable} ${lato.variable} ${sourceCodePro.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
