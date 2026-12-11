import Image from "next/image";

import { testimonialsContent } from "@/i18n/home/testimonials";
import type { Locale } from "@/i18n/routing";
import { cloudinaryImage } from "@/app/lib/cloudinary";

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  /** Review month, YYYY-MM. */
  reviewedAt: string;
  avatarInitials: string;
  image_avatar?: string;
  source: string;
  sourceUrl: string;
}

function Stars({ rating }: { rating: number }) {
  return Array.from({ length: 5 }, (_, index) => (
    <span
      key={index}
      className={`text-xl ${index < rating ? "text-yellow-400" : "text-gray-300"}`}
      aria-hidden="true"
    >
      ★
    </span>
  ));
}

/** One review card, shared by the static first paint and the Swiper carousel. */
export function TestimonialCard({ testimonial, locale }: { testimonial: Testimonial; locale: Locale }) {
  const content = testimonialsContent[locale];

  return (
    <a
      href={testimonial.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.reviewLinkLabel(testimonial.name, testimonial.source)}
      className="block bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-xl shadow-lg p-4 sm:p-6 min-h-[360px] w-full max-w-md mx-auto border border-gray-700/50 transition-colors hover:border-brand-green/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"
    >
      <div className="flex flex-col items-center text-center h-full">
        {testimonial.image_avatar ? (
          <Image
            src={cloudinaryImage(testimonial.image_avatar, "f_auto,q_auto,c_fill,g_face,w_128,h_128")}
            alt={testimonial.name}
            width={64}
            height={64}
            className="mb-4 h-16 w-16 rounded-full border-2 border-brand-purple-light object-cover shadow-md"
          />
        ) : (
          <div
            className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-purple-light bg-brand-purple-deep text-lg font-bold text-brand-purple-soft shadow-md"
            aria-hidden="true"
          >
            {testimonial.avatarInitials}
          </div>
        )}

        <div
          className="flex justify-center mb-2 md:mb-3"
          role="img"
          aria-label={content.ratingLabel(testimonial.rating, 5)}
        >
          <Stars rating={testimonial.rating} />
        </div>

        <blockquote className="text-gray-300 italic mb-2 md:mb-4 text-sm leading-relaxed whitespace-pre-line flex-1">
          &ldquo;{testimonial.comment}&rdquo;
        </blockquote>

        <div className="flex flex-col items-center justify-center mt-4 md:mt-6">
          <cite className="not-italic font-semibold text-white text-base">{testimonial.name}</cite>
          <time dateTime={testimonial.reviewedAt} className="text-gray-400 text-sm">
            {content.reviewDate(testimonial.reviewedAt)}
          </time>
          <p className="mt-2 text-brand-green text-sm font-semibold">
            {content.sourceLabel(testimonial.source)}
            <span aria-hidden="true"> ↗</span>
          </p>
        </div>
      </div>
    </a>
  );
}
