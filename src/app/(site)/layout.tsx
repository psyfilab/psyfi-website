import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Method } from "@/components/Method";
import { Product } from "@/components/Product";
import { Process } from "@/components/Process";
import { Partners } from "@/components/Partners";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { ContactWidget } from "@/components/ContactWidget";
import { RouteSync } from "@/components/RouteSync";
import { DiagnosticProvider } from "@/components/DiagnosticModal";
import { TeamProvider } from "@/components/TeamSheet";
import { MotionRoot } from "@/components/MotionRoot";
import { BlogSheet } from "@/components/BlogSheet";
import { blogFonts } from "@/lib/blogFonts";
import { BlogPreview } from "@/components/BlogPreview";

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
                        <Method />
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