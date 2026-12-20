import type { Metadata } from 'next';
import LegalPage from '../../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Privacy policy · DBALL', description: 'What data the DBALL app processes and your rights.' };

export default function Page() {
  return <LegalPage name="privacy" />;
}
