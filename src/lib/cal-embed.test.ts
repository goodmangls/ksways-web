import { describe, expect, it } from 'vitest';
import { buildCalEmbedScript, calLinkFromBookingUrl } from './cal-embed';

describe('Cal.com floating popup embed', () => {
  it('derives the user/event path only from cal.com booking URLs', () => {
    expect(calLinkFromBookingUrl('https://cal.com/ksways-jaehong/30min')).toBe('ksways-jaehong/30min');
    expect(calLinkFromBookingUrl('https://app.cal.com/ksways-jaehong/30min/')).toBe('ksways-jaehong/30min');
    expect(calLinkFromBookingUrl('https://calendly.com/ksways/intro')).toBeUndefined();
    expect(calLinkFromBookingUrl('https://cal.com.evil.example/ksways')).toBeUndefined();
    expect(calLinkFromBookingUrl('https://cal.com/')).toBeUndefined();
    expect(calLinkFromBookingUrl(undefined)).toBeUndefined();
  });

  it('builds the official loader with the event, brand colors and localized button text', () => {
    const en = buildCalEmbedScript('ksways-jaehong/30min', 'en');
    expect(en).toContain('"https://app.cal.com/embed/embed.js"');
    expect(en).toContain('Cal("init", "ksways", { origin: "https://app.cal.com" })');
    expect(en).toContain('"calLink":"ksways-jaehong/30min"');
    expect(en).toContain('"buttonText":"Book a consultation"');
    // Ink text on bronze: white on bronze fails WCAG AA.
    expect(en).toContain('"buttonColor":"#b88a5a"');
    expect(en).toContain('"buttonTextColor":"#001112"');
    expect(en).toContain('Cal.config.forwardQueryParams = true');

    expect(buildCalEmbedScript('ksways-jaehong/30min', 'ko-KR')).toContain('"buttonText":"상담 예약"');
  });

  it('cannot break out of the inline script through the cal link', () => {
    const script = buildCalEmbedScript('a"</script><script>alert(1)//', 'en');
    expect(script).not.toContain('</script>');
    expect(script).toContain('"calLink":"a\\"\\u003c/script>\\u003cscript>alert(1)//"');
  });
});
