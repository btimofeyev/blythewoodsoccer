import Image from "next/image";

import { LinkButton } from "@/components/link-button";
import { linksConfig } from "@/config/links.config";

export function MlsGoHero() {
  return (
    <section
      id="club-hero"
      aria-labelledby="mls-go-title"
      className="border-b border-white/10 bg-[var(--color-bg)] pt-[4.25rem] sm:pt-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-10">
        <div className="order-2 flex flex-col lg:order-1">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[var(--color-accent)]">
            Spring 2027 · MLS GO · Co-ed
          </p>
          <h1 id="mls-go-title" className="mt-4 max-w-xl font-display text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Recreational soccer
          </h1>
          <dl className="mt-6 space-y-4 border-y border-white/15 py-5">
            <div>
              <dt className="sr-only">Date and time</dt>
              <dd className="text-xl font-semibold text-white sm:text-2xl">
                <time dateTime="2027-01-07">Registration: January 7 – March 1</time>
              </dd>
              <dd className="mt-1 text-base text-[var(--color-text-muted)]">
                First practice March 9 · Last game May 7
              </dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="font-semibold text-white">Richland County Wellness Center</dd>
              <dd className="mt-1 text-sm text-[var(--color-text-muted)]">306 Flora Drive, Columbia, SC 29223</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton href={linksConfig.recreationalRegistration}>MLS GO Registration</LinkButton>
            <LinkButton href="/downloads/mls-go-spring-2027.png" variant="secondary">View the Flyer</LinkButton>
          </div>
          <p className="mt-5 text-sm leading-6 text-[var(--color-text-muted)]">
            One-hour practices run Tuesday through Thursday between 5 and 7 PM. Games are Fridays at 6 PM.
          </p>
        </div>

        <a
          href="/downloads/mls-go-spring-2027.png"
          target="_blank"
          rel="noreferrer"
          aria-label="Open the full-size Spring 2027 MLS GO flyer"
          className="order-1 mx-auto flex w-full max-w-[20rem] justify-center transition-transform duration-300 motion-safe:hover:-translate-y-1 sm:max-w-[24rem] lg:order-2 xl:max-w-[26rem]"
        >
          <Image
            src="/images/mls-go-spring-2027.webp"
            alt="Blythewood Soccer Club Spring 2027 MLS GO recreational soccer flyer"
            width={1080}
            height={1440}
            preload
            sizes="(min-width: 1280px) 416px, (min-width: 640px) 384px, 320px"
            className="h-auto w-full lg:max-h-[calc(100svh-10rem)] lg:w-auto"
          />
        </a>
      </div>
    </section>
  );
}
