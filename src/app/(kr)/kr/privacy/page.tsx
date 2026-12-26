import { PrivacyPolicyPage } from '@/components/PrivacyPolicyPage';
import { privacyMetadata } from '@/lib/privacy-policy';

export const metadata = privacyMetadata('kr');

export default function KoreanPrivacyPage() {
  return <PrivacyPolicyPage locale="kr" />;
}
