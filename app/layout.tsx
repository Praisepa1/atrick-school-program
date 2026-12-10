import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ATRICK | Technology Education", description: "Practical technology, coding and digital skills education from ATRICK." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
