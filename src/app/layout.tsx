import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udbhav Mishra — Full Stack Developer",
  description:
    "Udbhav Mishra (Cammander) — Full Stack Developer specializing in the MERN stack, React, Next.js and Node.js. Based in Jaipur, Rajasthan.",
  keywords: [
    "Udbhav Mishra",
    "Cammander",
    "Zivcord",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Jaipur Developer",
  ],
  authors: [{ name: "Udbhav Mishra" }],
  openGraph: {
    title: "Udbhav Mishra — Full Stack Developer",
    description:
      "Full Stack Developer with hands-on experience building production web applications using the MERN stack, React, and Next.js.",
    type: "website",
  },
  metadataBase: new URL("https://udbhavmishra.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-editor-bg text-editor-text">
        {children}
      </body>
    </html>
  );
}
