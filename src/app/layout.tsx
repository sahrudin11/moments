import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moments — A collection of memories",
  description: "A personal collection of captured moments.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
