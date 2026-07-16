import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DispatchAI — AI Truck Dispatcher",
    template: "%s · DispatchAI"
  },
  description:
    "AI-powered trucking dispatch platform for US carriers, owner operators, and dispatchers.",
  manifest: "/manifest.json",
  applicationName: "DispatchAI",
  icons: { icon: "/icon.svg" }
};

export const viewport: Viewport = {
  themeColor: "#1f47f5",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
