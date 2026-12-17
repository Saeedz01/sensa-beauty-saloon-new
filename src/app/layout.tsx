import type { Metadata } from "next";
import { Great_Vibes, Jost, Playfair_Display } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const serif = Playfair_Display({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"] });
const sans = Jost({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SenSa Beauty & Spa | Ozone Park, NY",
  description:
    "SenSa Beauty & Spa in Ozone Park, New York. Threading, waxing, facials, massage, eyelash extensions, microblading and red light therapy. Where beauty meets confidence.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${sans.variable} h-full antialiased`}>
      <body className="type-body min-h-full flex flex-col">{children}</body>
    </html>
  );
}
