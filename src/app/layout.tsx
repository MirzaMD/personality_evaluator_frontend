import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Made by Mirza Hussain",
  description: "Analyze your personality based by answering the provided questions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
