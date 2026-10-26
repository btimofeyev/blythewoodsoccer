import Image from "next/image";

import { LinkButton } from "@/components/link-button";
import { linksConfig } from "@/config/links.config";

export function EvaluationsHero() {
  return (
    <section
      id="club-hero"
      aria-labelledby="evaluations-title"
      className="border-b border-white/10 bg-[var(--color-bg)] pt-[4.25rem] sm:pt-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-10">
        <div className="order-2 flex flex-col lg:order-1">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[var(--color-accent)]">
            Free evaluations · Academy & Select · U8–U14
          </p>
          <h1 id="evaluations-title" className="mt-4 max-w-xl font-display text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Mid-year soccer evaluations.
          </h1>
          <dl className="mt-6 space-y-4 border-y border-white/15 py-5">
            <div>
              <dt className="sr-only">Date and time</dt>
              <dd className="text-xl font-semibold text-white sm:text-2xl">
                <time dateTime="2026-12-05">Saturday, December 5, 2026</time>
              </dd>
              <dd className="mt-1 text-base text-[var(--color-text-muted)]">
                10:00 AM–12:00 PM · Check-in from 9:30 AM
              </dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="font-semibold text-white">Richland County Wellness Center</dd>
              <dd className="mt-1 text-sm text-[var(--color-text-muted)]">306 Flora Drive, Columbia, SC 29223</dd>
            </div>
          </dl>
          <div className="order-first mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:order-none lg:mt-6 lg:mb-0">
            <LinkButton href={linksConfig.evaluations}>Register for Free</LinkButton>
            <LinkButton href="/downloads/december-2026-evaluations.pdf" variant="secondary">View the Flyer</LinkButton>
          </div>
          <p className="mt-5 text-sm leading-6 text-[var(--color-text-muted)]">
            Bring a soccer ball, shin guards, cleats, and water. Bring a friend!
          </p>
        </div>

        <a
          href={linksConfig.evaluations}
          target="_blank"
          rel="noreferrer"
          aria-label="Register for the December 5 free Academy and Select evaluations"
          className="order-1 mx-auto flex w-full max-w-[20rem] justify-center transition-transform duration-300 motion-safe:hover:-translate-y-1 sm:max-w-[24rem] lg:order-2 xl:max-w-[26rem]"
        >
          <Image
            src="/images/december-2026-evaluations.webp"
            alt="Blythewood Soccer Club 2026–2027 mid-year and spring soccer evaluations flyer. Academy and Select, U8–U14. Saturday, December 5, 10 AM–noon at Richland County Wellness Center."
            width={1067}
            height={1600}
            preload
            sizes="(min-width: 1280px) 416px, (min-width: 640px) 384px, 320px"
            className="h-auto w-full lg:max-h-[calc(100svh-10rem)] lg:w-auto"
          />
        </a>
      </div>
    </section>
  );
}
