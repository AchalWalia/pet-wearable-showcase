import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Pet Wearable for your Dog — Built with Claude",
  description:
    "A collar that classifies a dog's activity in real time, built end-to-end with Claude by a Product Manager with no hardware or coding background.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
