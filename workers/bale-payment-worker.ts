/**
 * Pashalan Secure Bale Payment Gateway Worker (Cloudflare Workers Free Tier)
 *
 * Keeps all sensitive Bale credentials strictly on the server side (`env.*`):
 *   - BALE_WALLET_TOKEN   (from Bale Wallet / Merchant panel)
 *   - BALE_BOT_TOKEN      (from @BotFather in Bale)
 *   - BALE_ADMIN_CHAT_ID  (your numeric Bale user/group chat ID for instant alerts)
 *   - BALE_WEBHOOK_SECRET (random 32+ char secret for /api/payment/bale/webhook/:secret)
 *   - SIGNING_SECRET      (random 32+ char secret for HMAC-SHA256 transaction signatures)
 */

export interface Env {
  BALE_WALLET_TOKEN?: string;
  BALE_BOT_TOKEN?: string;
  BALE_ADMIN_CHAT_ID?: string;
  BALE_WEBHOOK_SECRET?: string;
  SIGNING_SECRET?: string;
}

const ALLOWED_ORIGINS = new Set<string>([
  'https://pashalan.ir',
  'https://www.pashalan.ir',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

function corsHeadersFor(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(
  request: Request,
  payload: unknown,
  status = 200
): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeadersFor(request),
    },
  });
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sigBuf)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sendAdminBaleAlert(env: Env, text: string): Promise<boolean> {
  const botToken = (env.BALE_BOT_TOKEN || '').trim();
  const chatId = (env.BALE_ADMIN_CHAT_ID || '').trim();
  if (!botToken || !chatId) return false;
  try {
    const resp = await fetch(
      `https://tapi.bale.ai/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: text.slice(0, 3500),
        }),
      }
    );
    const data = (await resp.json()) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}

function getSigningSecret(env: Env): string {
  return (
    (env.SIGNING_SECRET || '').trim() ||
    (env.BALE_WEBHOOK_SECRET || '').trim() ||
    (env.BALE_BOT_TOKEN || '').trim()
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeadersFor(request) });
    }

    const hasWalletToken = Boolean((env.BALE_WALLET_TOKEN || '').trim());
    const hasBotToken = Boolean((env.BALE_BOT_TOKEN || '').trim());
    const hasAdminChatId = Boolean((env.BALE_ADMIN_CHAT_ID || '').trim());
    const hasWebhookSecret = Boolean((env.BALE_WEBHOOK_SECRET || '').trim());
    const isLive = hasWalletToken && hasBotToken;

    // 1. Gateway Status
    if (pathname === '/api/payment/bale/status' && request.method === 'GET') {
      return jsonResponse(request, {
        ok: true,
        gateway: 'بله (کیف‌پول و درگاه پرداخت پیام‌رسان بله)',
        endpoint: 'https://tapi.bale.ai',
        mode: isLive ? 'live-bale-api' : 'awaiting-secrets',
        hasWalletToken,
        hasBotToken,
        hasAdminChatId,
        hasWebhookSecret,
      });
    }

    // 2. Create Official Bale Invoice Link
    if (pathname === '/api/payment/bale/create' && request.method === 'POST') {
      let body: Record<string, unknown> = {};
      try {
        body = (await request.json()) as Record<string, unknown>;
      } catch {
        return jsonResponse(request, { ok: false, error: 'درخواست نامعتبر است.' }, 400);
      }

      const cleanName = typeof body.clientName === 'string' ? body.clientName.trim() : '';
      const cleanPhone =
        typeof body.phone === 'string' ? body.phone.replace(/\s+/g, '').trim() : '';
      const cleanDomain =
        typeof body.domainName === 'string'
          ? body.domainName.trim().slice(0, 80)
          : 'yourbrand.ir';
      const cleanTitle =
        typeof body.orderTitle === 'string'
          ? body.orderTitle.trim().slice(0, 120)
          : 'سفارش طراحی سایت پاشالان';
      const numericAmountToman = Number(body.amountToman);

      if (cleanName.length < 2 || cleanName.length > 80) {
        return jsonResponse(
          request,
          { ok: false, error: 'نام و نام خانوادگی کارفرما معتبر نیست.' },
          400
        );
      }
      if (!/^(09\d{9}|\+989\d{9})$/.test(cleanPhone)) {
        return jsonResponse(
          request,
          { ok: false, error: 'شماره موبایل معتبر ایران وارد کنید.' },
          400
        );
      }
      if (
        !Number.isFinite(numericAmountToman) ||
        numericAmountToman < 1000 ||
        numericAmountToman > 5_000_000_000
      ) {
        return jsonResponse(
          request,
          { ok: false, error: 'مبلغ تراکنش نامعتبر است.' },
          400
        );
      }

      if (!isLive) {
        return jsonResponse(
          request,
          {
            ok: false,
            error:
              'توکن‌های درگاه بله (BALE_WALLET_TOKEN و BALE_BOT_TOKEN) هنوز در سرور تنظیم نشده‌اند.',
          },
          503
        );
      }

      const amountRial = Math.round(numericAmountToman * 10);
      const randBytes = new Uint8Array(4);
      crypto.getRandomValues(randBytes);
      const txId = `BALE-${[...randBytes]
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()}`;

      const signingSecret = getSigningSecret(env);
      const signature = await hmacSha256Hex(
        signingSecret,
        `${txId}|${amountRial}|${cleanPhone}`
      );

      const botToken = env.BALE_BOT_TOKEN!.trim();
      const walletToken = env.BALE_WALLET_TOKEN!.trim();

      try {
        const baleResp = await fetch(
          `https://tapi.bale.ai/bot${botToken}/createInvoiceLink`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: cleanTitle.slice(0, 32),
              description: `سفارش ${cleanName} - دامنه ${cleanDomain}`.slice(0, 255),
              payload: txId,
              provider_token: walletToken,
              prices: [
                {
                  label: 'مبلغ قابل پرداخت (ریال)',
                  amount: amountRial,
                },
              ],
            }),
          }
        );

        const baleJson = (await baleResp.json()) as {
          ok?: boolean;
          result?: string;
          description?: string;
        };

        if (!baleJson.ok || typeof baleJson.result !== 'string') {
          return jsonResponse(
            request,
            {
              ok: false,
              error:
                baleJson.description ||
                'پاسخ معتبری از سرور درگاه پرداخت بله دریافت نشد.',
            },
            502
          );
        }

        const rawRes = baleJson.result.trim();
        const normalizedInvoiceUrl = rawRes.startsWith('https://')
          ? rawRes
          : rawRes.startsWith('invoice_id=')
          ? `https://ble.ir/Pashalanbot?${rawRes}`
          : `https://ble.ir/Pashalanbot?invoice_id=${encodeURIComponent(rawRes)}`;

        await sendAdminBaleAlert(
          env,
          `فاکتور جدید درگاه بله صادر شد:\nشناسه: ${txId}\nمشتری: ${cleanName}\nموبایل: ${cleanPhone}\nدامنه: ${cleanDomain}\nمبلغ: ${numericAmountToman.toLocaleString('fa-IR')} تومان`
        );

        return jsonResponse(request, {
          ok: true,
          transactionId: txId,
          signature,
          amountToman: numericAmountToman,
          amountRial,
          mode: 'live-bale-api',
          invoiceLink: normalizedInvoiceUrl,
          message:
            'لینک پرداخت رسمی کیف‌پول بله (@Pashalanbot) با موفقیت صادر شد. در حال انتقال به درگاه...',
        });
      } catch {
        return jsonResponse(
          request,
          { ok: false, error: 'ارتباط با سرور درگاه بله با خطا مواجه شد.' },
          502
        );
      }
    }

    // 3. Verify Bale Transaction Signature & Remote Status
    if (pathname === '/api/payment/bale/verify' && request.method === 'POST') {
      let body: Record<string, unknown> = {};
      try {
        body = (await request.json()) as Record<string, unknown>;
      } catch {
        return jsonResponse(request, { ok: false, error: 'درخواست نامعتبر است.' }, 400);
      }

      const transactionId = typeof body.transactionId === 'string' ? body.transactionId.trim() : '';
      const signature = typeof body.signature === 'string' ? body.signature.trim() : '';
      const phone = typeof body.phone === 'string' ? body.phone.replace(/\s+/g, '').trim() : '';
      const amountRial = Number(body.amountRial) || 0;

      if (
        !/^BALE-[A-F0-9]{8}$/.test(transactionId) ||
        !/^[a-f0-9]{64}$/i.test(signature) ||
        !/^(09\d{9}|\+989\d{9})$/.test(phone) ||
        !Number.isFinite(amountRial) ||
        amountRial < 10_000
      ) {
        return jsonResponse(
          request,
          { ok: false, error: 'اطلاعات تایید تراکنش ناقص یا نامعتبر است.' },
          400
        );
      }

      const signingSecret = getSigningSecret(env);
      if (!signingSecret) {
        return jsonResponse(
          request,
          { ok: false, error: 'کلید امضای سرور تنظیم نشده است.' },
          503
        );
      }

      const expected = await hmacSha256Hex(
        signingSecret,
        `${transactionId}|${Math.round(amountRial)}|${phone}`
      );
      if (!timingSafeEqualStr(expected, signature.toLowerCase())) {
        return jsonResponse(
          request,
          { ok: false, error: 'امضای امنیتی تراکنش معتبر نیست.' },
          403
        );
      }

      let remoteStatus: unknown = null;
      if (isLive) {
        try {
          const resp = await fetch(
            `https://tapi.bale.ai/bot${env.BALE_BOT_TOKEN!.trim()}/inquireTransaction`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ transaction_id: transactionId }),
            }
          );
          remoteStatus = await resp.json();
        } catch {
          remoteStatus = null;
        }
      }

      return jsonResponse(request, {
        ok: true,
        verified: true,
        transactionId,
        remoteStatus,
        verifiedAt: new Date().toISOString(),
      });
    }

    // 4. Official Bale Webhook (pre_checkout_query & successful_payment)
    if (pathname.startsWith('/api/payment/bale/webhook/') && request.method === 'POST') {
      const providedSecret = pathname.slice('/api/payment/bale/webhook/'.length);
      const expectedSecret = (env.BALE_WEBHOOK_SECRET || '').trim();
      if (!expectedSecret || !timingSafeEqualStr(providedSecret, expectedSecret)) {
        return jsonResponse(request, { ok: false, error: 'Forbidden' }, 403);
      }

      let update: Record<string, any> = {};
      try {
        update = (await request.json()) as Record<string, any>;
      } catch {
        return jsonResponse(request, { ok: false }, 400);
      }

      const botToken = (env.BALE_BOT_TOKEN || '').trim();
      const walletToken = (env.BALE_WALLET_TOKEN || '').trim();

      // Auto-send interactive payment card (sendInvoice) whenever a user taps "شروع" (/start) in @Pashalanbot
      if (update.message?.chat?.id && typeof update.message?.text === 'string' && botToken && walletToken) {
        const chatId = update.message.chat.id;
        const text = update.message.text.trim();
        if (text.startsWith('/start')) {
          const param = text.replace(/^\/start\s*/i, '').trim();
          const amountMatch = param.match(/(\d{5,9})/);
          const amountToman = amountMatch
            ? Math.min(50_000_000, Math.max(50_000, Number(amountMatch[1])))
            : 10_000_000;
          const amountRial = amountToman * 10;

          await fetch(`https://tapi.bale.ai/bot${botToken}/sendInvoice`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              title: 'فاکتور رسمی طراحی سایت پاشالان',
              description: `پرداخت امن سفارش طراحی سایت و خدمات پاشالان (pashalan.ir) — مبلغ ${amountToman.toLocaleString('fa-IR')} تومان. روی دکمه «پرداخت» زیر بزنید تا محیط پرداخت بانکی باز شود.`,
              payload: `PSH-BOT-${Date.now()}`,
              provider_token: walletToken,
              prices: [
                {
                  label: 'مبلغ قابل پرداخت (ریال)',
                  amount: amountRial,
                },
              ],
            }),
          });
        }
      }

      if (update.pre_checkout_query?.id && botToken) {
        await fetch(`https://tapi.bale.ai/bot${botToken}/answerPreCheckoutQuery`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pre_checkout_query_id: String(update.pre_checkout_query.id),
            ok: true,
          }),
        });
      }

      if (update.message?.successful_payment) {
        const sp = update.message.successful_payment;
        await sendAdminBaleAlert(
          env,
          `پرداخت موفق درگاه بله ثبت شد!\nشناسه فاکتور: ${String(sp.invoice_payload || '-').slice(0, 40)}\nمبلغ: ${Math.round((Number(sp.total_amount) || 0) / 10).toLocaleString('fa-IR')} تومان\nکد رهگیری بله: ${String(sp.provider_payment_charge_id || '-').slice(0, 64)}`
        );
      }

      return jsonResponse(request, { ok: true });
    }

    // 5. Instant Admin Alert on New Orders
    if (pathname === '/api/orders' && request.method === 'POST') {
      let body: Record<string, any> = {};
      try {
        body = (await request.json()) as Record<string, any>;
      } catch {
        return jsonResponse(request, { ok: false }, 400);
      }
      const cleanName = typeof body.clientName === 'string' ? body.clientName.trim().slice(0, 80) : '';
      const cleanPhone =
        typeof body.phone === 'string' ? body.phone.replace(/\s+/g, '').trim() : '';
      if (cleanName.length < 2 || !/^(09\d{9}|\+989\d{9})$/.test(cleanPhone)) {
        return jsonResponse(request, { ok: false, error: 'اطلاعات سفارش معتبر نیست.' }, 400);
      }
      const alertSent = await sendAdminBaleAlert(
        env,
        `سفارش جدید در پاشالان ثبت شد:\nکد رهگیری: ${String(body.code || '-').slice(0, 32)}\nنام: ${cleanName}\nموبایل: ${cleanPhone}\nپروژه: ${String(body.title || '-').slice(0, 120)}\nدامنه: ${String(body.domainName || '-').slice(0, 80)}\nمبلغ: ${(Number(body.priceToman) || 0).toLocaleString('fa-IR')} تومان\nوضعیت: ${String(body.paymentStatus || '-').slice(0, 32)}`
      );
      return jsonResponse(request, { ok: true, baleAlertSent: alertSent });
    }

    return jsonResponse(request, { ok: false, error: 'Not Found' }, 404);
  },
};
