import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GettingHere from "@/components/GettingHere";
import ContactForm from "@/components/ContactForm";
import { ADDRESS, MAP_LINK, mailto } from "@/lib/contact";
import { RESERVATIONS } from "@/lib/stay";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Bon Vivant Lifestyle Resort & Spa in Nashik for stays, weddings, dining and spa bookings.",
};

const LINK =
  "underline decoration-gold underline-offset-4 transition-colors hover:text-cta";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px] lg:min-h-[860px]">
            <Image
              src="/images/resort/reception-desk.jpg"
              alt="The reception at Bon Vivant"
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="px-6 py-16 sm:px-14 lg:px-12 lg:py-24 xl:px-20">
            <h1 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
              Contact us
            </h1>
            <p className="mt-5 max-w-md text-sm leading-loose text-foreground/70">
              Questions about a stay, a celebration or a table for dinner? Write
              to us and our team will reply.
            </p>

            <dl className="mt-10 grid gap-8 border-y border-border py-8 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-12">
              <div>
                <dt className="text-label uppercase text-muted">Reservations</dt>
                <dd className="mt-1.5 text-foreground">
                  <a href={mailto("Enquiry")} className={`block break-words py-1.5 ${LINK}`}>
                    {RESERVATIONS.email}
                  </a>
                  {RESERVATIONS.phone ? (
                    <a
                      href={`tel:${RESERVATIONS.phone.replace(/\s/g, "")}`}
                      className={`block py-1.5 ${LINK}`}
                    >
                      {RESERVATIONS.phone}
                    </a>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="text-label uppercase text-muted">The resort</dt>
                <dd className="mt-3 leading-relaxed text-foreground">
                  {ADDRESS.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-1 inline-block py-1.5 ${LINK}`}
                  >
                    Open in Google Maps
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </section>

        <GettingHere />
      </main>
      <Footer showCta={false} />
    </>
  );
}
