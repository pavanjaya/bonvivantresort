import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Emblem from "@/components/Emblem";

export const metadata: Metadata = { title: "Page not found" };

const BUTTON =
  "rounded-full px-10 py-4 text-button uppercase transition-colors";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-28 text-center">
        <Emblem className="h-8 w-auto text-gold" />
        <h1 className="mt-8 font-serif text-3xl font-light text-foreground sm:text-4xl">
          This path leads nowhere
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
          The page you were looking for has moved or does not exist.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="/" className={`bg-cta text-cta-foreground hover:bg-accent ${BUTTON}`}>
            Back to the resort
          </a>
          <a
            href="/rooms"
            className={`border border-foreground/40 text-foreground hover:bg-foreground hover:text-background ${BUTTON}`}
          >
            See rooms
          </a>
        </div>
      </main>
      <Footer showCta={false} />
    </>
  );
}
