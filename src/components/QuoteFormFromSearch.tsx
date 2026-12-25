'use client';

import { useSearchParams } from 'next/navigation';
import { QuoteForm } from './QuoteForm';
import { getQuoteInitialValues, type QuoteLocale } from '@/lib/quote-form';

// /quote 를 정적 렌더링으로 유지하기 위해 ?service= 는 서버 페이지가 아니라
// 이 클라이언트 래퍼가 읽는다. 페이지 쪽 Suspense 경계가 프리렌더를 보장한다.
export function QuoteFormFromSearch({ locale = 'en', directSend = false }: { locale?: QuoteLocale; directSend?: boolean }) {
  const searchParams = useSearchParams();
  const service = searchParams.get('service');
  const initialValues = getQuoteInitialValues(service);

  // 서비스 페이지에서 ?service= 로 들어오면 그 맥락이 우선이므로 저장된 초안을 덮어쓰지 않는다.
  return <QuoteForm initialValues={initialValues} locale={locale} restoreDraft={!service} directSend={directSend} />;
}
