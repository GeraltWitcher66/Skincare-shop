import { Hono } from 'hono'

// The Worker in front of the storefront. The catalogue ships with the app;
// these routes validate what a real store would send to a server. Replace the
// bodies with Stripe Checkout, a mailer or D1 writes when you connect them.
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

async function body(c: { req: { json: <T>() => Promise<T> } }): Promise<Record<string, unknown> | null> {
  const data = await c.req.json<unknown>().catch(() => null)
  return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orders', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'سفارش را به‌صورت JSON بفرستید.' }, 400)
  const fields: Record<string, string> = {}
  if (!EMAIL.test(str(b.email))) fields.email = 'یک ایمیل معتبر وارد کنید.'
  if (str(b.name).length < 2) fields.name = 'نام و نام خانوادگی را وارد کنید.'
  if (str(b.address).length < 5) fields.address = 'نشانی خیابان را وارد کنید.'
  if (str(b.city).length < 2) fields.city = 'شهر را وارد کنید.'
  if (!/^[A-Za-z0-9 -]{3,10}$/.test(str(b.postcode))) fields.postcode = 'کد پستی معتبر وارد کنید.'
  if (!['standard', 'express'].includes(str(b.shipping))) fields.shipping = 'یک روش ارسال انتخاب کنید.'
  const items = Array.isArray(b.items) ? b.items : []
  const validItems = items.filter(
    (i): i is { slug: string; quantity: number } =>
      !!i && typeof i === 'object' && typeof (i as { slug?: unknown }).slug === 'string' && Number.isInteger((i as { quantity?: unknown }).quantity) && (i as { quantity: number }).quantity > 0 && (i as { quantity: number }).quantity <= 20,
  )
  if (!items.length) return c.json({ error: 'سبد خرید شما خالی است.' }, 400)
  if (validItems.length !== items.length) return c.json({ error: 'یکی از اقلام سبد خرید معتبر نیست.' }, 400)
  if (Object.keys(fields).length) return c.json({ error: 'فیلدهای مشخص‌شده را بررسی کنید.', fields }, 422)
  const reference = `DL-${Date.now().toString(36).toUpperCase().slice(-6)}`
  return c.json({ reference }, 201)
})

app.post('/api/newsletter', async (c) => {
  const b = await body(c)
  if (!b || !EMAIL.test(str(b.email))) return c.json({ error: 'یک ایمیل معتبر وارد کنید.', fields: { email: 'یک ایمیل معتبر وارد کنید.' } }, 422)
  return c.json({ ok: true }, 201)
})

app.post('/api/contact', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'پیام را به‌صورت JSON بفرستید.' }, 400)
  const fields: Record<string, string> = {}
  if (str(b.name).length < 2) fields.name = 'نام خود را بنویسید.'
  if (!EMAIL.test(str(b.email))) fields.email = 'یک ایمیل معتبر وارد کنید.'
  if (!str(b.topic)) fields.topic = 'یک موضوع انتخاب کنید.'
  if (str(b.message, 4000).length < 10) fields.message = 'حداقل ۱۰ نویسه بنویسید.'
  if (Object.keys(fields).length) return c.json({ error: 'فیلدهای مشخص‌شده را بررسی کنید.', fields }, 422)
  return c.json({ ok: true, ticket: `T-${Math.floor(10000 + Math.random() * 89999)}` }, 201)
})

app.post('/api/reviews', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'نظر را به‌صورت JSON بفرستید.' }, 400)
  const fields: Record<string, string> = {}
  const rating = Number(b.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fields.rating = 'امتیازی از ۱ تا ۵ انتخاب کنید.'
  if (str(b.name).length < 2) fields.name = 'نام نمایشی را وارد کنید.'
  if (str(b.title).length < 3) fields.title = 'برای نظر خود یک عنوان کوتاه بنویسید.'
  if (str(b.body, 2000).length < 20) fields.body = 'حداقل ۲۰ نویسه بنویسید.'
  if (!str(b.product)) fields.product = 'محصول مشخص نیست.'
  if (Object.keys(fields).length) return c.json({ error: 'فیلدهای مشخص‌شده را بررسی کنید.', fields }, 422)
  return c.json({ ok: true, id: crypto.randomUUID() }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'یافت نشد' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
