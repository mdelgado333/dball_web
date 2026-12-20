import type { Metadata } from 'next';
import LegalPage from '../../ui/legal/legal-page';

export const metadata: Metadata = { title: 'Terms of use · DBALL', description: 'Terms of use of the DBALL app.' };

export default function Page() {
  return <LegalPage name="terms" />;
}
