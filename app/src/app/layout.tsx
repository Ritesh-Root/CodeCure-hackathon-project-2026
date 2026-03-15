import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RoleProvider } from "@/context/role-context";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Code Cure - Health Tech Platform",
  description: "Modern healthcare management platform for staff and patients",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}
