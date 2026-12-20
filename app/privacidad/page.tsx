import type { Metadata } from 'next';
import LegalPage from '../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Política de privacidad · DBALL', description: 'Qué datos trata la app DBALL y qué derechos tienes.' };

export default function Page() {
  return <LegalPage name="privacidad" />;
}
