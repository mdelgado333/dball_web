import type { Metadata } from 'next';
import LegalPage from '../../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Support · DBALL', description: 'Help and FAQ for the DBALL app.' };

export default function Page() {
  return <LegalPage name="support" />;
}
