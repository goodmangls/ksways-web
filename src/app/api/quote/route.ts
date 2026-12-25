import { getQuoteSendConfig, parseQuoteSubmission, sendQuoteEmail } from '@/lib/quote-send';

// Two 4,000-character notes and every one-line field in Korean stay under this.
const MAX_BODY_BYTES = 64 * 1024;

const answer = (status: number) => Response.json({ ok: status === 200 }, { status, headers: { 'Cache-Control': 'no-store' } });

function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host || !URL.canParse(origin)) return false;
  return new URL(origin).host === host;
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const config = getQuoteSendConfig(process.env);
  if (!config) return answer(503);
  if (!isSameOrigin(request)) return answer(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return answer(415);
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return answer(413);

  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_BODY_BYTES) return answer(413);

  const submission = parseQuoteSubmission(parseJson(new TextDecoder().decode(body)));
  if (!submission) return answer(400);

  return answer((await sendQuoteEmail(submission, config)) ? 200 : 502);
}
