import { CommandPalette } from "@/components/chrome/CommandPalette";
import { Cursor } from "@/components/chrome/Cursor";
import { Curtain } from "@/components/chrome/Curtain";
import { Navbar } from "@/components/chrome/Navbar";
import { Toaster } from "@/components/chrome/Toaster";
import { GLCanvas } from "@/components/gl/GLCanvas";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Footer } from "@/components/sections/Footer";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SmoothScroll>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <GLCanvas />
      <CommandPalette />
      <Toaster />
      <Cursor />
      <Curtain />
      <div className="grain" aria-hidden="true" />
    </SmoothScroll>
  );
}
