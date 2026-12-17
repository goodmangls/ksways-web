import { describe, expect, it } from 'vitest';
import { buildCalEmbedScript, calEmbedTargetFromBookingUrl } from './cal-embed';

const target = { calLink: 'ksways-jaehong/30min', params: {} };

describe('Cal.com floating popup embed', () => {
  it('derives the user/event path only from cal.com booking URLs', () => {
    expect(calEmbedTargetFromBookingUrl('https://cal.com/ksways-jaehong/30min')).toEqual(target);
    expect(calEmbedTargetFromBookingUrl('https://app.cal.com/ksways-jaehong/30min/')).toEqual(target);
    expect(calEmbedTargetFromBookingUrl('https://calendly.com/ksways/intro')).toBeUndefined();
    expect(calEmbedTargetFromBookingUrl('https://cal.com.evil.example/ksways')).toBeUndefined();
    expect(calEmbedTargetFromBookingUrl('https://cal.com/')).toBeUndefined();
    expect(calEmbedTargetFromBookingUrl(undefined)).toBeUndefined();
  });

  it('keeps booking options from the URL query for the popup', () => {
    expect(calEmbedTargetFromBookingUrl('https://cal.com/ksways-jaehong/30min?duration=30')).toEqual({
      calLink: 'ksways-jaehong/30min',
      params: { duration: '30' },
    });
    const script = buildCalEmbedScript({ calLink: 'ksways-jaehong/30min', params: { duration: '30', layout: 'week_view' } }, 'en');
    expect(script).toContain('"config":{"duration":"30","layout":"month_view","useSlotsViewOnSmallScreen":"true"}');
  });

  it('builds the official loader with the event, brand colors and localized button text', () => {
    const en = buildCalEmbedScript(target, 'en');
    expect(en).toContain('"https://app.cal.com/embed/embed.js"');
    expect(en).toContain('Cal("init", "ksways", { origin: "https://app.cal.com" })');
    expect(en).toContain('"calLink":"ksways-jaehong/30min"');
    expect(en).toContain('"buttonText":"Book a consultation"');
    // Ink text on bronze: white on bronze fails WCAG AA.
    expect(en).toContain('"buttonColor":"#b88a5a"');
    expect(en).toContain('"buttonTextColor":"#001112"');
    expect(en).toContain('Cal.config.forwardQueryParams = true');

    expect(buildCalEmbedScript(target, 'ko-KR')).toContain('"buttonText":"상담 예약"');
  });

  it('cannot break out of the inline script through the config', () => {
    const script = buildCalEmbedScript({ calLink: 'a"</script><script>alert(1)//', params: { x: '</script>' } }, 'en');
    expect(script).not.toContain('</script>');
    expect(script).toContain('"calLink":"a\\"\\u003c/script>\\u003cscript>alert(1)//"');
  });
});
