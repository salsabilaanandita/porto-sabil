import type { Metadata } from "next";
import { Inter_Tight, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salsabila Anandita Putri — Junior Web Developer · Quality Assurance",
  description:
    "Portofolio Salsabila Anandita Putri — Fresh Graduate SMK Wikrama Bogor (PPLG) dengan pengalaman web development, REST API, analisis sistem, dan Quality Assurance.",
  keywords: [
    "Salsabila Anandita Putri",
    "Junior Web Developer",
    "Quality Assurance",
    "PHP",
    "CodeIgniter",
    "Laravel",
    "Next.js",
    "React",
    "PostgreSQL",
    "MySQL",
    "REST API",
  ],
  authors: [{ name: "Salsabila Anandita Putri" }],
  icons: {
    icon: "/logo.png?v=2",
    shortcut: "/logo.png?v=2",
    apple: "/logo.png?v=2",
  },
  openGraph: {
    title: "Salsabila Anandita Putri — Junior Web Developer · Quality Assurance",
    description:
      "Portofolio Salsabila Anandita Putri — Web Development, Software Testing (Manual QA Tester), System Analysis, dan Database Management.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${interTight.variable} antialiased font-sans`}
    >
      <body className="min-h-screen bg-[#F7F7F5] text-[#111111] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}

