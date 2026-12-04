import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UYANIS 2026 | 4th Edition",
  description: "UYANIS — All India Quiz Programme, organised by MIC Darul Irshad Academy, Chattanchal, Kasaragod.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
