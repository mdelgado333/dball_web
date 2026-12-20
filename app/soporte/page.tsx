import type { Metadata } from 'next';
import LegalPage from '../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Soporte · DBALL', description: 'Ayuda y preguntas frecuentes de la app DBALL.' };

export default function Page() {
  return <LegalPage name="soporte" />;
}
