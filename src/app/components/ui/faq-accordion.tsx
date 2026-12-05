import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type FaqItem = { question: string; answer: string };

/**
 * FAQ list as native <details> disclosures: no JavaScript, and a closed answer
 * stays in the HTML, so search engines index it and find-in-page reveals it.
 * Items are independent (no shared `name`), so several can be open at once.
 * The open/close animation lives in globals.css under `.faq-item`.
 *
 * - "divided": flat rows with a top divider, for use inside a card.
 * - "cards": each item is its own bordered card.
 */
export function FaqAccordion({
  items,
  variant = "divided",
}: {
  items: FaqItem[];
  variant?: "divided" | "cards";
}) {
  const cards = variant === "cards";

  return (
    <div className={cn(cards && "space-y-4")}>
      {items.map((faq) => (
        <details
          key={faq.question}
          className={cn(
            "faq-item group",
            cards
              ? "rounded-lg border border-gray-200 dark:border-gray-700"
              : "border-t border-neutral-200 dark:border-white/10",
          )}
        >
          <summary
            className={cn(
              "flex cursor-pointer list-none items-start gap-3 rounded-md font-heading font-semibold text-neutral-900 dark:text-white",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black",
              "[&::-webkit-details-marker]:hidden",
              cards ? "p-6 text-xl" : "py-5 text-lg",
            )}
          >
            <ChevronDown
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 -rotate-90 text-brand-link group-open:rotate-0 motion-safe:transition-transform dark:text-brand-green"
            />
            <span>{faq.question}</span>
          </summary>
          <p
            className={cn(
              "max-w-[60ch] text-pretty leading-relaxed",
              cards
                ? "px-6 pb-6 sm:pl-14 text-gray-600 dark:text-gray-300"
                : "pb-6 pl-8 text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:text-base",
            )}
          >
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
