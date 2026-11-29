import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
    <html lang="en" className="h-full scroll-smooth antialiased selection:bg-[#b8e9df] selection:text-[#123c38] motion-reduce:scroll-auto">
      <body className="min-h-full flex flex-col bg-[#f6f9f7] font-sans text-[#173c37] motion-reduce:[&_*]:[animation-duration:0.01ms] motion-reduce:[&_*]:[animation-iteration-count:1] motion-reduce:[&_*]:[transition-duration:0.01ms]">
        {children}
      </body>
    </html>
  );
}
