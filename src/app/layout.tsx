import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SmartCare | Better care, closer to home", template: "%s | SmartCare" },
  description: "Compassionate, connected healthcare for every stage of life.",
  openGraph: {
    title: "SmartCare | Better care, closer to home",
    description: "Compassionate, connected healthcare for every stage of life.",
    siteName: "SmartCare",
    type: "website",
    images: [{ url: "/SmartCare%20Blue%20Healthcare%20Logo.png", alt: "SmartCare healthcare" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
