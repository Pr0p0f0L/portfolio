import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avishek Chakraborty | CSE Graduate · Data, Databases & Applied AI",
  description:
    "Portfolio of Avishek Chakraborty: CSE graduate (CGPA 3.859, Dean's List of Honor), adjunct lecturer and computer vision research assistant working with SQL, Python and AI.",
  openGraph: {
    title: "Avishek Chakraborty",
    description: "CSE Graduate · Data, Databases & Applied AI",
    images: ["/avishek.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
