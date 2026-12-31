import type { Metadata } from "next";
import { CursorMotion } from "@/components/cursor-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUSH — Helping Unheard Students Heal",
  description: "A welcoming space to grow, connect, discover and be heard.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <CursorMotion />
      </body>
    </html>
  );
}
