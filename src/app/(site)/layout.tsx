import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Product } from "@/components/Product";
import { Process } from "@/components/Process";
import { Partners } from "@/components/Partners";
import { CallToAction } from "@/components/CallToAction";
import { BlogPreview } from "@/components/BlogPreview";
import { Footer } from "@/components/Footer";
import { ContactWidget } from "@/components/ContactWidget";
import { RouteSync } from "@/components/RouteSync";
import { DiagnosticProvider } from "@/components/DiagnosticModal";
import { TeamProvider } from "@/components/TeamSheet";
import { BlogSheet } from "@/components/BlogSheet";
import { blogFonts } from "@/lib/blogFonts";
import { MotionRoot } from "@/components/MotionRoot";

/**
 * The whole site lives here, once. Each URL (/, /method, /team ...) is a tiny
 * page file that only sets its own title; this layout never reloads when the
 * visitor moves between them.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <MotionRoot>
            <DiagnosticProvider>
                <TeamProvider>
                    <RouteSync />
                    <Header />
                    <main>
                        <Hero />
                        <Stats />
                        <Product />
                        <Process />
                        <Partners />
                        <CallToAction />
                        <BlogPreview />
                    </main>
                    <Footer />
                    <ContactWidget />
                    <div className={blogFonts}>
                        <BlogSheet />
                    </div>
                    {children}
                </TeamProvider>
            </DiagnosticProvider>
        </MotionRoot>
    );
}