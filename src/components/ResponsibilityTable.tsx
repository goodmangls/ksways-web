import type { ResponsibilityStep } from '@/lib/service-pages.kr';

const cellText = 'ks-type-body text-base leading-[1.6] text-pretty';
const mobileLabel = 'block text-xs font-bold md:hidden';

/**
 * Who does what, step by step. From `md` up the KSWAYS column is one unbroken navy lane beside the
 * shipper column; below that each step is a block with a navy KSWAYS half. The lane is a fixed dark
 * island (palette names, not theme roles) and keeps a border so it still reads on the dark theme.
 * Roles are written out because changing `display` drops table semantics in some browsers.
 */
export function ResponsibilityTable({ steps, labelledBy }: { steps: ResponsibilityStep[]; labelledBy: string }) {
  return (
    <table role="table" aria-labelledby={labelledBy} className="block w-full md:table md:table-fixed md:border-separate md:border-spacing-0">
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="md:table-row">
          <th role="columnheader" scope="col" className="w-[24%] border-b border-ink pb-[18px] pr-6 text-left align-bottom text-sm font-bold text-subtle">단계</th>
          <th role="columnheader" scope="col" className="w-[34%] border-b border-ink pb-4 pr-6 text-left align-bottom text-lg font-extrabold text-ink">화주</th>
          <th role="columnheader" scope="col" className="rounded-t-[24px] border border-border-dark bg-navy px-8 pb-4 pt-6 text-left align-bottom text-lg font-extrabold text-accent-soft">KSWAYS</th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="grid gap-5 md:table-row-group">
        {steps.map(({ step, shipper, ksways }, index) => (
          <tr key={step} role="row" className="group block overflow-hidden rounded-[24px] border border-hairline bg-raised md:table-row md:overflow-visible md:rounded-none md:border-0 md:bg-transparent">
            <th role="rowheader" scope="row" className="block px-5 pt-5 text-left align-top text-lg font-extrabold leading-[1.5] text-ink md:table-cell md:border-b md:border-hairline md:px-0 md:py-6 md:pr-6">
              <span aria-hidden="true" className="mr-3 font-mono text-[13px] font-semibold text-accent-text">{String(index + 1).padStart(2, '0')}</span>
              {step}
            </th>
            <td role="cell" className={`${cellText} block px-5 pb-5 pt-3 align-top text-ink/76 md:table-cell md:border-b md:border-hairline md:px-0 md:py-6 md:pr-6`}>
              <span aria-hidden="true" className={`${mobileLabel} text-subtle`}>화주</span>
              {shipper}
            </td>
            <td role="cell" className={`${cellText} block bg-navy px-5 py-4 align-top font-semibold text-white md:table-cell md:border-x md:border-b md:border-border-dark md:px-8 md:py-6 md:group-last:rounded-b-[24px]`}>
              <span aria-hidden="true" className={`${mobileLabel} text-accent-soft`}>KSWAYS</span>
              {ksways}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
