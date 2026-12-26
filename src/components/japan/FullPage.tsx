import { lazy, Suspense, type ReactNode } from "react";
import { Dock } from "./Dock";
import { Header } from "./Header";
import { Hero, Ticker } from "./Hero";
import { Reveal } from "./Reveal";

/*
 * The whole landing (SITE_STAGE = "full"). Every section after the Hero is a lazy chunk;
 * they are still prerendered into the HTML (text for crawlers and AI search) and hydrate
 * when their chunk arrives.
 */
const lazySection = <K extends string>(load: () => Promise<Record<K, () => ReactNode>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })));

const About = lazySection(() => import("./About"), "About");
const WhyUs = lazySection(() => import("./WhyUs"), "WhyUs");
const Reviews = lazySection(() => import("./Reviews"), "Reviews");
const Highlights = lazySection(() => import("./Highlights"), "Highlights");
const Omotenashi = lazySection(() => import("./Omotenashi"), "Omotenashi");
const RouteSection = lazySection(() => import("./Route"), "Route");
const Program = lazySection(() => import("./Program"), "Program");
const Price = lazySection(() => import("./Price"), "Price");
const Faq = lazySection(() => import("./Faq"), "Faq");
const FinalCTA = lazySection(() => import("./FinalCTA"), "FinalCTA");
const Footer = lazySection(() => import("./Footer"), "Footer");

/** One Suspense boundary per lazy section, so each hydrates independently. */
function Deferred({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

export function FullPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
      <Header />
      <main className="mx-auto max-w-7xl border-x border-gridline bg-paper/60">
        <Hero />
        <Ticker />
        <Deferred>
          <Highlights />
        </Deferred>
        <Deferred>
          <About />
        </Deferred>
        <Deferred>
          <WhyUs />
        </Deferred>
        <Deferred>
          <Reviews />
        </Deferred>
        <Deferred>
          <RouteSection />
        </Deferred>
        <Deferred>
          <Program />
        </Deferred>
        <Deferred>
          <Omotenashi />
        </Deferred>
        <Deferred>
          <Price />
        </Deferred>
        <Deferred>
          <Faq />
        </Deferred>
        <Deferred>
          <FinalCTA />
        </Deferred>
      </main>
      <Deferred>
        <Footer />
      </Deferred>
      <Dock />
      <Reveal />
    </div>
  );
}
