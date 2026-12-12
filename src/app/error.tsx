"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Emblem from "@/components/Emblem";
import { RESERVATIONS } from "@/lib/stay";

const BUTTON =
  "rounded-full px-10 py-4 text-button uppercase transition-colors";

// Shown when a page breaks while loading or running.
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-28 text-center">
        <Emblem className="h-8 w-auto text-gold" />
        <h1 className="mt-8 font-serif text-3xl font-light text-foreground sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
          This page did not load properly. Please try again in a moment.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className={`bg-cta text-cta-foreground hover:bg-accent ${BUTTON}`}
          >
            Try again
          </button>
          <a
            href="/"
            className={`border border-foreground/40 text-foreground hover:bg-foreground hover:text-background ${BUTTON}`}
          >
            Back to the resort
          </a>
        </div>
        {RESERVATIONS.phone ? (
          <p className="mt-8 text-sm text-foreground/70">
            Or call us on{" "}
            <a
              href={`tel:${RESERVATIONS.phone.replace(/\s/g, "")}`}
              className="py-2 text-foreground underline decoration-gold underline-offset-4"
            >
              {RESERVATIONS.phone}
            </a>
          </p>
        ) : null}
      </main>
      <Footer showCta={false} />
    </>
  );
}
