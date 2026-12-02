import Image from "next/image";
import { PrimaryButton } from "./ui/PrimaryButton";
import { business } from "../../data/business";
import { remoteSupportContent } from "@/i18n/home/remote-support";
import type { Locale } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/i18n/whatsapp";

/** Static export disables the next/image optimizer, so Cloudinary does the resizing. */
const TEAMVIEWER_ILLUSTRATION =
  "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto,w_960/v1789576479/ijac/teamviewer_jnywg9.png";

export function RemoteSupportBanner({ locale = "es" }: { locale?: Locale }) {
  const content = remoteSupportContent[locale];
  return (
    <section
      aria-labelledby="remote-support-title"
      className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold tracking-wide text-neutral-200">
            {content.eyebrow}
          </p>
          <h2
            id="remote-support-title"
            className="max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl text-balance"
          >
            {content.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-200 sm:text-lg">
            {content.description}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
            {content.coordination}
          </p>
          {content.disclaimer ? <p className="mt-3 max-w-2xl text-xs leading-6 text-neutral-400">{content.disclaimer}</p> : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton
              text={content.cta}
              href={getWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              colorVariant="green"
              className="justify-start"
            />
            {business.remoteSupportBookingUrl ? (
              <PrimaryButton
                text={content.bookingCta}
                href={business.remoteSupportBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                colorVariant="purple"
                className="justify-start"
              />
            ) : null}
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full max-w-md py-6">
          {/* The illustration ships on its own near-black ground; the radial mask fades its
              edges into the banner so no rectangle shows against the banner. */}
          <Image
            src={TEAMVIEWER_ILLUSTRATION}
            alt=""
            width={1672}
            height={941}
            unoptimized
            className="relative h-auto w-full [mask-image:radial-gradient(closest-side,black_45%,transparent)]"
          />
          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            {content.status}
          </div>
        </div>
      </div>
    </section>
  );
}
