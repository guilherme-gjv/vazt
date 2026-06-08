import { OAuthConsentTemplate } from '@/components/templates/OAuthConsentTemplate';

export const metadata = {
  title: 'Authorize | Blog JuncoSoft',
  description: 'Review and approve application access.',
};

export default function ConsentPage() {
  return <OAuthConsentTemplate />;
}
