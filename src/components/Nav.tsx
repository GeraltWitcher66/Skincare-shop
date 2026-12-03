import { Heart, Menu, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'

import { nav } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { Avatar, Logo } from './Art'
import { Drawer } from './Drawer'
import { CountBadge, IconButton, iconButtonClass } from './ui'

/** Site header. `overlay` sits on the hero photo in white; `solid` on the page. */
export function Nav({ tone = 'solid' }: { tone?: 'overlay' | 'solid' }) {
  const { count, wishlist, setCartOpen } = useStore()
  const [menu, setMenu] = useState(false)
  const glass = tone === 'overlay'
  const iconTone = glass ? 'glass' : 'solid'
  return (
    <header className={cx('relative z-20 flex items-center gap-4 lg:gap-10', glass && 'on-dark')}>
      <Logo tone={glass ? 'glass' : 'solid'} />
      <nav aria-label="اصلی" className="hidden md:block">
        <ul className="flex items-center gap-1">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cx(
                    'inline-flex h-11 items-center rounded-pill px-4 text-[17px] transition-colors duration-200',
                    glass ? 'text-white hover:bg-white/15' : 'text-ink-2 hover:bg-ink/5',
                    isActive && (glass ? 'bg-white/20' : 'bg-white shadow-card'),
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ms-auto flex items-center gap-2 sm:gap-3">
        <div className="flex items-center">
          <CountBadge count={wishlist.length} className="relative z-10 -me-2 ring-0" />
          <Link to="/wishlist" aria-label={`علاقه‌مندی‌ها، ${wishlist.length} ذخیره‌شده`} title="علاقه‌مندی‌ها" className={iconButtonClass(iconTone, 'lg')}>
            <Heart className="fill-current" aria-hidden />
          </Link>
        </div>
        <IconButton label={`سبد خرید، ${count} قلم`} tone={iconTone} size="lg" className="relative" onClick={() => setCartOpen(true)}>
          <ShoppingCart aria-hidden />
          {count > 0 && <CountBadge count={count} className="absolute -right-1 -top-1" />}
        </IconButton>
        <Link to="/orders" aria-label="حساب و سفارش‌های شما" title="سفارش‌های شما" className="round hidden rounded-full sm:block">
          <Avatar index={2} size={52} className="ring-[3px] ring-white" />
        </Link>
        <IconButton label="باز کردن منو" tone={iconTone} size="lg" className="md:hidden" onClick={() => setMenu(true)}>
          <Menu aria-hidden />
        </IconButton>
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} title="منو">
        <nav aria-label="موبایل">
          <ul className="space-y-1">
            {[...nav, { label: 'علاقه‌مندی‌ها', to: '/wishlist' }, { label: 'سفارش‌های شما', to: '/orders' }].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setMenu(false)}
                  className={({ isActive }) => cx('flex h-14 items-center rounded-field px-4 text-[20px] font-medium tracking-[-0.02em]', isActive ? 'bg-white shadow-card' : 'hover:bg-white/60')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
    </header>
  )
}
