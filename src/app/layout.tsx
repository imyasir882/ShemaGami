import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShemaGami - AI Image Generator",
  description: "Advanced AI image generation and editing powered by Google Gemini",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {children}
      </body>
    </html>
  );
}
