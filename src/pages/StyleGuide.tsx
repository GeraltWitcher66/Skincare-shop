import { Heart, Package, Play, ShoppingBag, ShoppingCart } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Avatar, AvatarStack, HeroArt, Logo } from '../components/Art'
import { NewsletterForm } from '../components/Chrome'
import { Drawer } from '../components/Drawer'
import { ProductCard, ProductCardCompact, ProductCardSkeleton } from '../components/ProductCard'
import { Packshot, ProductArt } from '../components/ProductArt'
import {
  Accordion,
  ActionPill,
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Chip,
  Container,
  CountBadge,
  EmptyState,
  Field,
  IconButton,
  Input,
  OptionCard,
  RatingInput,
  SectionHeading,
  Select,
  Skeleton,
  Spinner,
  Stars,
  Stepper,
  Textarea,
  TextLink,
  type ButtonVariant,
} from '../components/ui'
import { bySlug, products } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'
import { colorTokens, motionTokens, radii, shadows, spacing, typeScale } from '../lib/tokens'

const sections = [
  ['colours', 'رنگ‌ها'],
  ['type', 'تایپوگرافی'],
  ['space', 'فاصله، شعاع، سایه'],
  ['motion', 'حرکت'],
  ['buttons', 'دکمه‌ها'],
  ['fields', 'فیلدها'],
  ['selection', 'چیپ‌ها و گزینه‌ها'],
  ['feedback', 'بازخورد'],
  ['products', 'کارت محصول'],
  ['identity', 'برند و تصویرسازی'],
  ['overlays', 'لایه‌های روی صفحه'],
] as const

const states = [
  ['پیش‌فرض', undefined],
  ['هاور', 'hover'],
  ['فوکوس', 'focus'],
  ['فشرده', 'pressed'],
] as const

export function StyleGuide() {
  useTitle('راهنمای طراحی')
  return (
    <Container className="mt-12">
      <SectionHeading as="h1" eyebrow="سیستم طراحی" title="راهنمای طراحی دیولب" body="همهٔ توکن‌ها و اجزایی که فروشگاه از آن‌ها ساخته شده، با خود کامپوننت‌های واقعی نمایش داده می‌شوند. حالت‌های هاور، فوکوس و فشرده با data-force ثابت شده‌اند." />
      <nav aria-label="بخش‌های راهنمای طراحی" className="sticky top-3 z-10 mt-8 -mx-1 flex gap-2 overflow-x-auto rounded-pill bg-page/85 p-1 backdrop-blur scrollbar-none">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="inline-flex h-10 shrink-0 items-center rounded-pill px-4 text-[14px] font-medium text-ink-2 hover:bg-white">
            {label}
          </a>
        ))}
      </nav>

      <Section id="colours" title="رنگ‌ها">
        {colorTokens.map((g) => (
          <div key={g.group} className="mb-8">
            <h3 className="mb-3 text-[15px] font-medium text-muted">{g.group}</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {g.items.map((c) => (
                <div key={c.name} className="overflow-hidden rounded-[22px] bg-surface shadow-card">
                  <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                  <div className="p-3">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-[13px] uppercase tabular-nums text-muted">{c.hex}</p>
                    <p className="mt-1 text-[12px] leading-snug text-muted">{c.use}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['hero-wall', 'حلقهٔ نور پشت محصول، لبه‌های تاریک‌تر برای متن سفید.'],
            ['wall-calm', 'یکنواخت و تاریک‌تر، برای پنل‌های پرمتن (AA برای متن سفید).'],
          ].map(([name, use]) => (
            <div key={name} className="overflow-hidden rounded-[22px] bg-surface shadow-card">
              <div className={`h-28 ${name}`} />
              <div className="p-3">
                <p className="font-medium">{name} utility</p>
                <p className="text-[13px] text-muted">{use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type" title="تایپوگرافی: وزیرمتن">
        <div className="divide-y divide-line">
          {typeScale.map((t) => (
            <div key={t.name} className="grid items-baseline gap-2 py-5 md:grid-cols-[160px_1fr]">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-[13px] text-muted">{t.spec}</p>
              </div>
              <p className={`${t.className} min-w-0 break-words`}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="space" title="فاصله، شعاع، سایه">
        <h3 className="mb-3 text-[15px] font-medium text-muted">فاصله (پیکسل)</h3>
        <div className="flex flex-wrap items-end gap-4">
          {spacing.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="rounded-[4px] bg-amber" style={{ width: s, height: s }} />
              <span className="text-[13px] tabular-nums text-muted">{s}</span>
            </div>
          ))}
        </div>
        <h3 className="mb-3 mt-10 text-[15px] font-medium text-muted">شعاع گوشه (squircle)</h3>
        <div className="flex flex-wrap gap-4">
          {radii.map((r) => (
            <div key={r.name} className="text-center">
              <div className="size-24 border border-line-strong bg-surface" style={{ borderRadius: r.value }} />
              <p className="mt-2 text-[14px] font-medium">{r.name}</p>
              <p className="text-[13px] text-muted">{r.value}</p>
            </div>
          ))}
        </div>
        <h3 className="mb-3 mt-10 text-[15px] font-medium text-muted">سایه‌ها</h3>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {shadows.map((s) => (
            <div key={s.name} className="grid h-28 place-items-center rounded-card bg-surface" style={{ boxShadow: s.value }}>
              <span className="font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      </Section>

      <MotionSection />

      <Section id="buttons" title="دکمه‌ها">
        {(['primary', 'secondary', 'light', 'ghost', 'danger'] as ButtonVariant[]).map((v) => (
          <Row key={v} label={v} dark={v === 'light'}>
            {states.map(([label, force]) => (
              <Button key={label} variant={v} force={force}>
                {label}
              </Button>
            ))}
            <Button variant={v} disabled>
              غیرفعال
            </Button>
            <Button variant={v} loading>
              در حال بارگذاری
            </Button>
          </Row>
        ))}
        <Row label="اندازه‌ها">
          <Button size="sm">کوچک ۴۰</Button>
          <Button size="md">متوسط ۴۸</Button>
          <Button size="lg">بزرگ ۵۶</Button>
          <Button>
            <ShoppingBag aria-hidden /> با آیکون
          </Button>
        </Row>
        <Row label="پیل عملیات" dark>
          {states.map(([label, force]) => (
            <ActionPill key={label} force={force} icon={<ShoppingCart aria-hidden />}>
              {label}
            </ActionPill>
          ))}
          <ActionPill icon={<ShoppingCart aria-hidden />} disabled>
            غیرفعال
          </ActionPill>
          <ActionPill icon={<ShoppingCart aria-hidden />} loading>
            در حال بارگذاری
          </ActionPill>
        </Row>
        {(['glass', 'solid', 'dark', 'plain'] as const).map((tone) => (
          <Row key={tone} label={`آیکون ${tone}`} dark={tone === 'glass'}>
            {states.map(([label, force]) => (
              <IconButton key={label} label={`${label} ${tone}`} tone={tone} force={force}>
                <Heart aria-hidden />
              </IconButton>
            ))}
            <IconButton label={`Disabled ${tone}`} tone={tone} disabled>
              <Heart aria-hidden />
            </IconButton>
            <div className="flex items-center">
              <CountBadge count={12} className="relative z-10 -me-2 ring-0" />
              <IconButton label="با شمارنده" tone={tone} size="lg">
                <Heart className="fill-current" aria-hidden />
              </IconButton>
            </div>
          </Row>
        ))}
        <Row label="لینک‌ها">
          <TextLink to="/shop">لینک متنی</TextLink>
          <Breadcrumbs items={[{ label: 'خانه', to: '/' }, { label: 'محصولات', to: '/shop' }, { label: 'سرم' }]} />
        </Row>
      </Section>

      <Section id="fields" title="فیلدها">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Field label="پیش‌فرض">{(p) => <Input {...p} placeholder="you@example.com" />}</Field>
          <Field label="هاور">{(p) => <Input {...p} force="hover" placeholder="you@example.com" />}</Field>
          <Field label="فوکوس">{(p) => <Input {...p} force="focus" defaultValue="maya@example.com" />}</Field>
          <Field label="خطا" error="یک ایمیل معتبر وارد کنید.">
            {(p) => <Input {...p} invalid defaultValue="maya@" />}
          </Field>
          <Field label="غیرفعال" hint="متن راهنما زیر فیلد می‌نشیند.">
            {(p) => <Input {...p} disabled defaultValue="قفل‌شده" />}
          </Field>
          <Field label="انتخابی">
            {(p) => (
              <Select {...p}>
                <option>همهٔ انواع پوست</option>
                <option>پوست خشک</option>
              </Select>
            )}
          </Field>
          <Field label="متن بلند" className="md:col-span-2">
            {(p) => <Textarea {...p} placeholder="بعد از یک هفته پوست‌تان چه حالی داشت؟" />}
          </Field>
          <Field label="خطای انتخاب" error="یک موضوع انتخاب کنید.">
            {(p) => (
              <Select {...p} invalid>
                <option>یک موضوع انتخاب کنید</option>
              </Select>
            )}
          </Field>
        </div>
        <Row label="شمارنده">
          <StepperDemo />
        </Row>
        <Row label="امتیاز">
          <RatingDemo />
          <Stars value={4.6} size={18} />
        </Row>
        <Row label="خبرنامه">
          <NewsletterForm />
        </Row>
      </Section>

      <Section id="selection" title="چیپ‌ها و گزینه‌ها">
        <Row label="چیپ">
          {states.map(([label, force]) => (
            <Chip key={label} force={force}>
              {label}
            </Chip>
          ))}
          <Chip selected>انتخاب‌شده</Chip>
          <Chip disabled>غیرفعال</Chip>
        </Row>
        <OptionDemo />
        <div className="mt-8">
          <Accordion
            defaultOpen={0}
            items={[
              { q: 'آکاردئون، باز', a: 'پاسخ‌ها در متن خاکستری می‌نشینند و با Enter یا Space باز و بسته می‌شوند.' },
              { q: 'آکاردئون، بسته', a: 'تا باز نشود پنهان است.' },
            ]}
          />
        </div>
      </Section>

      <Section id="feedback" title="بازخورد">
        <Row label="نشان‌ها">
          <Badge>خنثی</Badge>
          <Badge tone="amber">کهربایی</Badge>
          <Badge tone="success">تحویل شده</Badge>
          <Badge tone="danger">ناموجود</Badge>
          <Badge tone="dark">پرفروش</Badge>
          <CountBadge count={3} />
        </Row>
        <div className="grid gap-3 md:grid-cols-3">
          <Alert>فیلدهای مشخص‌شده را بررسی کنید.</Alert>
          <Alert tone="success">نظر شما منتشر شد.</Alert>
          <Alert tone="neutral">تسویهٔ نمونه: مبلغی کسر نمی‌شود.</Alert>
        </div>
        <Row label="بارگذاری">
          <Spinner />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-48 rounded-pill" />
        </Row>
        <Row label="توست">
          <ToastDemo />
        </Row>
        <Card className="mt-6">
          <EmptyState icon={<Package aria-hidden />} title="حالت خالی" body="برای سبد خالی، علاقه‌مندی‌ها، سفارش‌ها و فیلترهای بدون نتیجه استفاده می‌شود." action={<Button size="sm">اقدام</Button>} />
        </Card>
      </Section>

      <Section id="products" title="کارت محصول">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <div className="hero-wall flex flex-wrap gap-4 rounded-card p-6">
            <div className="w-[186px]">
              <ProductCardCompact product={bySlug('centella-facial-serum')!} className="h-[296px]" />
            </div>
            <div className="w-[186px]">
              <ProductCardCompact product={bySlug('calming-toner-pads')!} className="h-[296px]" force="hover" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ProductCard product={bySlug('daily-sheer-spf')!} />
            <ProductCard product={bySlug('barrier-recovery-gel')!} force="hover" />
            <ProductCardSkeleton />
          </div>
        </div>
      </Section>

      <Section id="identity" title="برند و تصویرسازی">
        <Row label="لوگو روی دیوار" dark>
          <Logo />
        </Row>
        <Row label="لوگو روی صفحه">
          <Logo tone="solid" withName />
        </Row>
        <Row label="آواتارها">
          {[0, 1, 2, 3].map((i) => (
            <Avatar key={i} index={i} size={52} />
          ))}
          <AvatarStack size={44} />
        </Row>
        <h3 className="mb-3 mt-6 text-[15px] font-medium text-muted">تصویر بسته‌بندی: عکس از PHOTOS، طرح SVG به‌عنوان جایگزین</h3>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {(['dropper', 'tube', 'jar', 'pads', 'pump', 'mist', 'stick'] as const).map((k) => {
            const p = products.find((x) => x.art.kind === k)!
            return (
              <div key={k} className="rounded-[22px] bg-surface p-3 text-center shadow-card">
                <div className="grid h-28 grid-cols-2 gap-1 rounded-[16px] bg-surface-2 p-2">
                  <ProductArt product={p} />
                  <Packshot art={p.art} label={k} />
                </div>
                <p className="mt-2 text-[13px] text-muted">{k}</p>
              </div>
            )
          })}
        </div>
        <div className="hero-wall mt-6 h-[420px] overflow-hidden rounded-card">
          <HeroArt className="mx-auto h-full w-full max-w-md" />
        </div>
      </Section>

      <Section id="overlays" title="لایه‌های روی صفحه">
        <Row label="کشو">
          <DrawerDemo />
        </Row>
      </Section>
    </Container>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-16 scroll-mt-20">
      <h2 id={`${id}-h`} className="mb-6 text-[30px] font-medium tracking-[-0.03em]">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-4 flex flex-col gap-3 rounded-card p-5 md:flex-row md:items-center ${dark ? 'wall-calm on-dark' : 'bg-surface shadow-card'}`}>
      <p className={`w-36 shrink-0 text-[14px] font-medium capitalize ${dark ? 'text-white' : 'text-muted'}`}>{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

function MotionSection() {
  const [run, setRun] = useState(0)
  return (
    <Section id="motion" title="حرکت">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card className="p-6">
          <ul className="divide-y divide-line">
            {motionTokens.map((m) => (
              <li key={m.name} className="flex flex-wrap justify-between gap-2 py-3 text-[14px]">
                <span className="font-medium">{m.name}</span>
                <span className="text-muted">
                  {m.value} / {m.use}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted">حرکت کاهش‌یافته: حلقه‌ها متوقف و ورودها بی‌درنگ می‌شوند.</p>
        </Card>
        <Card className="flex flex-col p-6">
          <div key={run} className="grid flex-1 grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="size-16 animate-rise rounded-[18px] bg-ink" />
              <span className="text-[13px] text-muted">rise</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} className="size-16 rounded-[18px] bg-amber" />
              <span className="text-[13px] text-muted">drawer, ease-soft</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-16 w-10 animate-float rounded-[12px] bg-sage" />
              <span className="text-[13px] text-muted">float</span>
            </div>
          </div>
          <Button variant="secondary" size="sm" className="mt-6 self-start" onClick={() => setRun((r) => r + 1)}>
            <Play aria-hidden /> پخش دوباره
          </Button>
        </Card>
      </div>
    </Section>
  )
}

function StepperDemo() {
  const [v, setV] = useState(2)
  return (
    <>
      <Stepper label="تعداد نمونه" value={v} onChange={setV} />
      <Stepper label="تعداد کوچک" size="sm" value={v} onChange={setV} />
    </>
  )
}

function RatingDemo() {
  const [v, setV] = useState(4)
  return <RatingInput value={v} onChange={setV} />
}

function OptionDemo() {
  const [v, setV] = useState('standard')
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <OptionCard name="sg-ship" value="standard" checked={v === 'standard'} onChange={setV} title="انتخاب‌شده" detail="۲ تا ۵ روز کاری" aside="۹۰٬۰۰۰ تومان" />
      <OptionCard name="sg-ship" value="express" checked={v === 'express'} onChange={setV} title="پیش‌فرض" detail="روز کاری بعد" aside="۱۸۰٬۰۰۰ تومان" />
      <OptionCard name="sg-ship-2" value="h" checked={false} onChange={() => {}} title="هاور" force="hover" />
      <OptionCard name="sg-ship-3" value="f" checked={false} onChange={() => {}} title="فوکوس" force="focus" />
      <OptionCard name="sg-ship-4" value="d" checked={false} onChange={() => {}} title="غیرفعال" disabled />
    </div>
  )
}

function ToastDemo() {
  const { toast } = useStore()
  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => toast('به علاقه‌مندی‌ها اضافه شد')}>
        نمایش توست
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast('به سبد خرید اضافه شد', 'success')}>
        توست موفق
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast('به سرور دسترسی نداشتیم', 'error')}>
        توست خطا
      </Button>
    </>
  )
}

function DrawerDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>باز کردن کشو</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="کشو" footer={<Button className="w-full" onClick={() => setOpen(false)}>تمام</Button>}>
        <p className="text-muted">فوکوس داخل کشو محبوس می‌شود. Escape یا دکمهٔ بستن، فوکوس را به دکمه‌ای که آن را باز کرد برمی‌گرداند.</p>
      </Drawer>
    </>
  )
}
