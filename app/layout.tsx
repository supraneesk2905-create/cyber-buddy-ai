import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "CyberBuddyAI",
  description: "AI Assistant for Cyberbullying Prevention",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-slate-100">

        {/* Navbar */}
        <header className="bg-purple-700 text-white shadow-lg">

          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

            <Link href="/" className="text-2xl font-bold">
              🤖 CyberBuddyAI
            </Link>

            <nav className="flex gap-5 text-sm">

              <Link
                href="/"
                className="hover:text-yellow-300"
              >
                Home
              </Link>

              <Link
                href="/chat"
                className="hover:text-yellow-300"
              >
                Chat
              </Link>

              <Link
                href="/report"
                className="hover:text-yellow-300"
              >
                Report
              </Link>

              <Link
                href="/dashboard"
                className="hover:text-yellow-300"
              >
                Dashboard
              </Link>

            </nav>

          </div>

        </header>

        {/* Content */}

        <main className="min-h-[calc(100vh-140px)]">

          {children}

        </main>

        {/* Footer */}

        <footer className="bg-white border-t text-center py-4 text-gray-500">

          © 2026 CyberBuddyAI | ระบบช่วยเหลือนักเรียนด้าน Cyberbullying

        </footer>

      </body>
    </html>
  );
}