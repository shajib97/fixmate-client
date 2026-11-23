import type { Metadata } from "next";
import { AppChrome } from "@/components/app-chrome";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: { default: "FixMate | Repairs made simple", template: "%s | FixMate" },
  description:
    "Find local device and appliance repair services, track the job, and pay after the work is complete.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <AppChrome>{children}</AppChrome>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
