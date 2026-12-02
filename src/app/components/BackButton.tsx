'use client'

import Link from 'next/link';
import { backButtonContent } from '@/i18n/chrome/back-button';
import { localizePath, type Locale } from '@/i18n/routing';

export function BackButton({ locale = 'es' }: { locale?: Locale }) {
  const copy = backButtonContent[locale];

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Link 
        href={localizePath('/', locale)}
        title={copy.homeTitle}
        className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200 font-medium text-center"
      >
        {copy.homeLabel}
      </Link>
      <button
        onClick={() => window.history.back()}
        className="px-6 py-2 bg-brand-green hover:bg-brand-green-hover text-neutral-950 rounded-lg transition-colors duration-200 font-medium"
      >
        {copy.backLabel}
      </button>
    </div>
  );
}
