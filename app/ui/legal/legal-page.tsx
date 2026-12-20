// App legal and support pages (privacy, terms, support), in Spanish and English.
// The HTML comes from the app repo's Markdown via scripts/build-legal.mjs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';

export type LegalPageName = 'privacidad' | 'terminos' | 'soporte' | 'privacy' | 'terms' | 'support';

// Each page and its twin in the other language.
const TWIN: Record<LegalPageName, { href: string; label: string; lang: 'es' | 'en' }> = {
  privacidad: { href: '/en/privacy', label: 'Read in English', lang: 'es' },
  terminos: { href: '/en/terms', label: 'Read in English', lang: 'es' },
  soporte: { href: '/en/support', label: 'Read in English', lang: 'es' },
  privacy: { href: '/privacidad', label: 'Leer en español', lang: 'en' },
  terms: { href: '/terminos', label: 'Leer en español', lang: 'en' },
  support: { href: '/soporte', label: 'Leer en español', lang: 'en' },
};

export default function LegalPage({ name }: { name: LegalPageName }) {
  const html = readFileSync(join(process.cwd(), 'app/ui/legal/content', `${name}.html`), 'utf8');
  const twin = TWIN[name];
  return (
    <div className="w-full px-4 pb-16">
      <article lang={twin.lang} className="legal mx-auto w-full max-w-3xl rounded-2xl bg-neutral-950 px-5 py-8 sm:px-10 sm:py-12">
        <p className="legal-switch">
          <Link href={twin.href} hrefLang={twin.lang === 'es' ? 'en' : 'es'}>
            {twin.label}
          </Link>
        </p>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </div>
  );
}
