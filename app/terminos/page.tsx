import type { Metadata } from 'next';
import LegalPage from '../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Términos de uso · DBALL', description: 'Condiciones de uso de la app DBALL.' };

export default function Page() {
  return <LegalPage name="terminos" />;
}
