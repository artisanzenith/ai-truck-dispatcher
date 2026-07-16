import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DispatchAI — AI Truck Dispatcher",
  description:
    "AI-powered trucking dispatch platform for US carriers, owner operators, and dispatchers.",
  manifest: "/manifest.json"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
