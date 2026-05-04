import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Typing Speed Benchmark — Compare Coding Speed Across Languages",
  description: "Benchmark your typing speed and accuracy when coding in different programming languages and frameworks. Track performance analytics and improve your coding speed."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="141615a5-edd7-4c0a-be08-65d19fc04c2f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
