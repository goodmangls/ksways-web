'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Cal.com 의 떠 있는 상담 버튼(<cal-floating-button>)은 <body> 에 붙어 화면 오른쪽 아래에 고정된다.
// 위치·크기를 바꾸는 임베드 옵션은 bottom-right/bottom-left 뿐이라, 겹침은 숨김으로 푼다.
//  - [data-cal-hide-zone] 요소(홈 히어로·실적 띠)가 화면에 보이는 동안 숨긴다 — 첫 화면의
//    "30+ years" 칸과 CTA 를 가리지 않게.
//  - [data-cal-hidden] 페이지(견적서)에서는 늘 숨긴다. 이 규칙은 CSS(:has)만으로 처리한다.
// 상태는 <html data-cal-zone="covered"> 하나로 CSS 에 넘긴다(globals.css).
export function CalFloatingVisibility() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const zones = Array.from(document.querySelectorAll('[data-cal-hide-zone]'));
    if (zones.length === 0) {
      delete root.dataset.calZone;
      return;
    }

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (visible.size > 0) root.dataset.calZone = 'covered';
      else delete root.dataset.calZone;
    });
    zones.forEach((zone) => observer.observe(zone));

    return () => {
      observer.disconnect();
      delete root.dataset.calZone;
    };
  }, [pathname]);

  return null;
}
