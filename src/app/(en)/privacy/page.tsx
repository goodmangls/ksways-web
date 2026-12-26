import { PrivacyPolicyPage } from '@/components/PrivacyPolicyPage';
import { privacyMetadata } from '@/lib/privacy-policy';

export const metadata = privacyMetadata('en');

export default function EnglishPrivacyPage() {
  return <PrivacyPolicyPage locale="en" />;
}
