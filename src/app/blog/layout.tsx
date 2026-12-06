import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactWidget } from "@/components/ContactWidget";
import { DiagnosticProvider } from "@/components/DiagnosticModal";
import { MotionRoot } from "@/components/MotionRoot";
import { blogFonts } from "@/lib/blogFonts";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className={blogFonts}>
      <MotionRoot>
        <DiagnosticProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <ContactWidget />
        </DiagnosticProvider>
      </MotionRoot>
    </div>
  );
}