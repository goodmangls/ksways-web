import type { PolicyBlock, PolicyCell, PolicyTable, PolicyText } from '@/lib/privacy-policy';
import { BodyText } from './Typography';

// 44px target; the negative margin keeps the text on the line of its row label.
const linkClass = '-my-2.5 inline-flex min-h-11 items-center font-bold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink';
const cellTextClass = 'ks-type-body text-sm leading-[1.6] [overflow-wrap:anywhere]';
const largeCellTextClass = 'ks-type-body text-base leading-[1.6] text-pretty';
const labelClass = 'text-xs font-bold text-subtle';

function RichText({ content }: { content: PolicyCell }) {
  if (typeof content === 'string') return content;
  const { lead, text, href } = content;
  const external = href?.startsWith('http');
  return (
    <>
      {lead ? <strong className="font-extrabold text-ink">{lead} </strong> : null}
      {href ? (
        <a href={href} className={linkClass} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {text}
        </a>
      ) : (
        text
      )}
    </>
  );
}

/**
 * A table from `md` up, one labelled block per row below that. The roles are written out because
 * changing `display` on table elements drops the table semantics in some browsers. `large` is body-md
 * text for service pages; the policy keeps 14px because it is long reference text.
 */
export function StackingTable({ columns, rows, label, large = false }: Omit<PolicyTable, 'type'> & { label: string; large?: boolean }) {
  const textClass = large ? largeCellTextClass : cellTextClass;
  const headClass = large ? 'text-lg font-extrabold text-ink first:w-[18%] first:text-sm first:font-bold first:text-subtle' : labelClass;
  return (
    <table role="table" aria-label={label} className={`mt-5 block w-full border-t border-ink md:table md:border-collapse ${large ? 'md:table-fixed' : ''}`}>
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="md:table-row">
          {columns.map((column) => (
            <th key={column} role="columnheader" scope="col" className={`${headClass} py-3 pr-5 text-left align-bottom last:pr-0`}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block md:table-row-group">
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} role="row" className="block border-b border-hairline py-4 md:table-row md:py-0">
            {row.map((cell, index) =>
              index === 0 ? (
                <th key={index} role="rowheader" scope="row" className={`${textClass} block text-left font-extrabold text-ink md:table-cell md:min-w-28 md:py-4 md:pr-5 md:align-top`}>
                  <RichText content={cell} />
                </th>
              ) : (
                <td key={index} role="cell" className={`${textClass} ${large ? 'mt-4' : 'mt-3'} block text-ink/76 md:mt-0 md:table-cell md:py-4 md:pr-5 md:align-top md:last:pr-0`}>
                  <span aria-hidden="true" className={`${large ? 'mb-0.5 text-sm font-bold text-ink' : labelClass} block md:hidden`}>{columns[index]}</span>
                  <RichText content={cell} />
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Six columns never fit the text column, so each row becomes its own labelled list at every width. */
function RecordList({ columns, rows, label }: PolicyTable & { label: string }) {
  return (
    <ul aria-label={label} className="mt-5 border-t border-ink">
      {rows.map(([name, ...cells], rowIndex) => (
        <li key={rowIndex} className="border-b border-hairline py-6">
          <p className={labelClass}>{columns[0]}</p>
          <p className={`${cellTextClass} font-extrabold text-ink`}><RichText content={name} /></p>
          <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {cells.map((cell, index) => (
              <div key={columns[index + 1]}>
                <dt className={labelClass}>{columns[index + 1]}</dt>
                <dd className={`${cellTextClass} text-ink/76`}><RichText content={cell} /></dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

function PolicyList({ items }: { items: PolicyText[] }) {
  return (
    <ul className="mt-5 grid gap-3">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
          <BodyText as="span" size="md" measure="default"><RichText content={item} /></BodyText>
        </li>
      ))}
    </ul>
  );
}

export function PolicyBlocks({ blocks, label }: { blocks: PolicyBlock[]; label: string }) {
  return blocks.map((block, index) => {
    if (block.type === 'list') return <PolicyList key={index} items={block.items} />;
    if (block.type === 'table') {
      const Table = block.columns.length > 4 ? RecordList : StackingTable;
      return <Table key={index} {...block} label={label} />;
    }
    return <BodyText key={index} size="md" measure="default" className="mt-5"><RichText content={block} /></BodyText>;
  });
}
