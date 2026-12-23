// Builds the app's legal and support pages (/privacidad, /terminos, /soporte and
// /en/privacy, /en/terms, /en/support) from the Markdown texts in the app repo.
// The texts are not edited here: this fills the {{...}} placeholders and
// converts to HTML with marked (GFM).
//
//   node scripts/build-legal.mjs ../../App/dball_client-store/docs/legal
//
// Output: app/ui/legal/content/<name>.html, committed and read at build time.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const source = resolve(process.argv[2] ?? '../../App/dball_client-store/docs/legal');
const out = resolve('app/ui/legal/content');

const VALUES = {
  name: 'Miguel Delgado Carrillo',
  nif: '51536064X',
  address: {
    es: 'Calle Salvia 6, Bloque A, 2.º C, 28232 Las Rozas de Madrid, España',
    en: 'Calle Salvia 6, Bloque A, 2C, 28232 Las Rozas de Madrid, Spain',
  },
  email: 'support@dball.app',
  date: { es: '23 de diciembre de 2026', en: 'December 23, 2026' },
  supabaseRegion: { es: 'UE (Irlanda)', en: 'EU (Ireland)' },
  emailProvider: 'Resend Inc.',
  emailRegion: { es: 'UE (Irlanda)', en: 'EU (Ireland)' },
};

const PLACEHOLDERS = {
  es: {
    NOMBRE_COMPLETO: VALUES.name,
    NIF: VALUES.nif,
    DIRECCION: VALUES.address.es,
    EMAIL_SOPORTE: VALUES.email,
    FECHA: VALUES.date.es,
    REGION_SUPABASE: VALUES.supabaseRegion.es,
    PROVEEDOR_EMAIL: VALUES.emailProvider,
    REGION_EMAIL: VALUES.emailRegion.es,
  },
  en: {
    FULL_NAME: VALUES.name,
    NIF: VALUES.nif,
    ADDRESS: VALUES.address.en,
    SUPPORT_EMAIL: VALUES.email,
    DATE: VALUES.date.en,
    SUPABASE_REGION: VALUES.supabaseRegion.en,
    EMAIL_PROVIDER: VALUES.emailProvider,
    EMAIL_REGION: VALUES.emailRegion.en,
  },
};

const PAGES = [
  ['privacidad', 'es'],
  ['terminos', 'es'],
  ['soporte', 'es'],
  ['privacy', 'en'],
  ['terms', 'en'],
  ['support', 'en'],
];

const tmp = mkdtempSync(join(tmpdir(), 'legal-'));
for (const [name, lang] of PAGES) {
  let md = readFileSync(join(source, `${name}.md`), 'utf8');
  md = md.replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => PLACEHOLDERS[lang][key] ?? m);
  const left = md.match(/\{\{[^}]*\}\}/g);
  if (left) throw new Error(`${name}.md still has ${[...new Set(left)].join(', ')}`);
  const input = join(tmp, `${name}.md`);
  writeFileSync(input, md);
  const html = execFileSync('npx', ['-y', 'marked@15.0.12', '--gfm', '-i', input], { encoding: 'utf8' });
  writeFileSync(join(out, `${name}.html`), html);
  console.log(`${name}.html`);
}
