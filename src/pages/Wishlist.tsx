import { Heart, ShoppingBag } from 'lucide-react'

import { ProductCard } from '../components/ProductCard'
import { Button, ButtonLink, Card, Container, EmptyState, SectionHeading } from '../components/ui'
import { bySlug } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'

export function Wishlist() {
  useTitle('علاقه‌مندی‌ها')
  const { wishlist, addMany } = useStore()
  const list = wishlist.map((s) => bySlug(s)!).filter(Boolean)
  return (
    <Container className="mt-12">
      <SectionHeading
        as="h1"
        eyebrow={`${list.length.toLocaleString('fa-IR')} ذخیره‌شده`}
        title="علاقه‌مندی‌های شما"
        action={
          list.length > 0 && (
            <Button onClick={() => addMany(list)}>
              <ShoppingBag aria-hidden /> افزودن همه به سبد
            </Button>
          )
        }
      />
      {list.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <Card className="mt-8">
          <EmptyState icon={<Heart aria-hidden />} title="هنوز چیزی ذخیره نکرده‌اید" body="روی قلب هر محصول بزنید تا برای بعد اینجا بماند. فهرست شما در همین مرورگر ذخیره می‌شود." action={<ButtonLink to="/shop">دیدن محصولات</ButtonLink>} />
        </Card>
      )}
    </Container>
  )
}
