import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      "Portofolio Salsabila Anandita Putri — Web Development, Software Testing (QA), System Analysis, dan Database Management.",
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
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} scroll-smooth antialiased selection:bg-[#0E1E5B]/15 selection:text-[#0E1E5B] font-sans`}
    >
      <body className="min-h-screen bg-[#F8F9FB] text-[#0F172A] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}

