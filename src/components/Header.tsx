import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { LINKS, isReleased, navEpisodes } from '@/data'

type Item = { label: string; href?: string; soon?: boolean; onClick?: () => void }
type Group = { n: string; title: string; href: string; items: Item[] }

function go(href: string) {
  const el = document.querySelector(href)
  const lenis = (window as any).lenis
  if (el && lenis) lenis.scrollTo(el, { duration: 1.6 })
  else el?.scrollIntoView({ behavior: 'smooth' })
}

export function useGroups(): Group[] {
  const eps = navEpisodes()
  return [
    {
      n: '01', title: 'The table', href: '#table',
      items: [
        { label: 'Menu V2', href: '#menu' },
        { label: 'Seatings', href: '#book' },
        { label: 'Book a seat', href: LINKS.whatsapp },
      ],
    },
    {
      n: '02', title: 'Odd but works', href: '#odd',
      items: eps.map((e) => ({
        label: `E.${String(e.n).padStart(2, '0')} ${e.dessert.split(',')[0]}`,
        href: isReleased(e) ? LINKS.series : undefined,
        soon: !isReleased(e),
      })),
    },
    {
      n: '03', title: 'The book', href: '#book-pdf',
      items: [
        { label: 'Flavor & Textures', href: LINKS.book || undefined, soon: !LINKS.book },
        { label: 'Free recipes', href: LINKS.bookSample || undefined, soon: !LINKS.bookSample },
      ],
    },
  ]
}

function MenuLink({ item, onNav }: { item: Item; onNav?: () => void }) {
  const external = item.href?.startsWith('http')
  if (item.soon || !item.href) {
    return (
      <span data-soon="Coming soon" className="block cursor-default whitespace-nowrap" tabIndex={0}>
        {item.label}
        <span className="visually-hidden">, coming soon</span>
      </span>
    )
  }
  return (
    <a
      href={item.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
      onClick={(e) => {
        if (!external) { e.preventDefault(); go(item.href!); onNav?.() }
        else if (item.href === LINKS.whatsapp) (window as any).trackWhatsAppInquiry?.('header')
      }}
      className="block whitespace-nowrap transition-opacity hover:opacity-50"
    >
      {item.label}
    </a>
  )
}

export function Header() {
  const groups = useGroups()
  const [title, setTitle] = useState('Dessert-only private dining')
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)

  // Centre title follows the section in view, like a running head.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-title]'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setTitle(en.target.getAttribute('data-title')!)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Colour flips over light sections.
  useEffect(() => {
    const lights = Array.from(document.querySelectorAll<HTMLElement>('[data-light]'))
    const check = () => {
      const y = 24
      const hit = lights.some((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y })
      bar.current?.setAttribute('data-on-light', hit ? '1' : '0')
    }
    check()
    const lenis = (window as any).lenis
    lenis?.on('scroll', check)
    window.addEventListener('scroll', check, { passive: true })
    return () => { lenis?.off?.('scroll', check); window.removeEventListener('scroll', check) }
  }, [])

  useEffect(() => {
    const lenis = (window as any).lenis
    open ? lenis?.stop() : lenis?.start()
    if (open) gsap.fromTo('.m-row', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, ease: 'power3.out' })
  }, [open])

  return (
    <>
      <header
        ref={bar}
        data-on-light="0"
        className="group/h t-ui fixed inset-x-0 top-0 z-50 text-[var(--paper)] mix-blend-normal transition-colors duration-300 data-[on-light='1']:text-[var(--ink)]"
      >
        <div className="flex items-start justify-between px-4 pt-4 md:px-5 md:pt-[18px]">
          {/* Mark + name */}
          <a href="#top" onClick={(e) => { e.preventDefault(); go('#top') }} className="flex items-center gap-2" aria-label="eightysix, back to top">
            <span className="block h-[18px] w-[14px] bg-current [mask:url(/site/mark-white.png)_center/contain_no-repeat]" />
            <span>eightysix</span>
          </a>

          {/* Index (desktop) */}
          <nav className="ml-[64px] hidden flex-1 gap-[26px] lg:flex" aria-label="Index">
            {groups.map((g) => (
              <div key={g.n} className="flex gap-3">
                <span className="opacity-60">{g.n}</span>
                <div className="soon-group space-y-[1px]">
                  <a href={g.href} onClick={(e) => { e.preventDefault(); go(g.href) }} className="block hover:opacity-50">{g.title}</a>
                  {g.items.map((it) => <MenuLink key={it.label} item={it} />)}
                </div>
              </div>
            ))}
          </nav>

          {/* Running head */}
          <div className="pointer-events-none absolute left-[63%] top-4 hidden -translate-x-1/2 text-center md:top-[18px] min-[1180px]:block">
            <span key={title} className="inline-block animate-[fadeUp_.5s_ease]">{title}</span>
          </div>

          <div className="flex items-start gap-6">
            <a href="#story" onClick={(e) => { e.preventDefault(); go('#story') }} className="hidden hover:opacity-50 md:block">Story</a>
            <a href={LINKS.instagram} target="_blank" rel="noopener" className="hidden hover:opacity-50 md:block">Instagram</a>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener"
              onClick={() => (window as any).trackWhatsAppInquiry?.('header_cta')}
              className="hidden hover:opacity-50 md:block"
            >
              Book (4)
            </a>
            <button onClick={() => setOpen(true)} className="lg:hidden" aria-expanded={open} aria-controls="m-menu">Index</button>
          </div>
        </div>
      </header>

      {/* Mobile index: full sheet. Coming-soon items carry a visible tag here, since there is no hover. */}
      <div
        id="m-menu"
        className={`t-ui fixed inset-0 z-[60] bg-[var(--night)] text-[var(--paper)] transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <div className="flex items-start justify-between px-4 pt-4">
          <span className="flex items-center gap-2">
            <span className="block h-[18px] w-[14px] bg-current [mask:url(/site/mark-white.png)_center/contain_no-repeat]" />
            eightysix
          </span>
          <button onClick={() => setOpen(false)}>Close</button>
        </div>
        <div className="mt-14 space-y-9 px-4">
          {groups.map((g) => (
            <div key={g.n} className="m-row grid grid-cols-[34px_1fr] gap-y-1.5">
              <span className="opacity-50">{g.n}</span>
              <a href={g.href} onClick={(e) => { e.preventDefault(); setOpen(false); setTimeout(() => go(g.href), 50) }} className="text-[22px] leading-none tracking-tight">{g.title}</a>
              {g.items.map((it) => (
                <div key={it.label} className="col-start-2 flex items-center justify-between gap-3 border-b border-white/10 pb-1.5">
                  {it.soon || !it.href ? (
                    <>
                      <span className="opacity-45" data-soon="Coming soon">{it.label}</span>
                      <span className="shrink-0 border border-white/40 px-1.5 py-[2px] text-[9px] opacity-80">Soon</span>
                    </>
                  ) : (
                    <MenuLink item={it} onNav={() => setOpen(false)} />
                  )}
                </div>
              ))}
            </div>
          ))}
          <div className="m-row grid grid-cols-[34px_1fr] gap-y-1.5 pt-4">
            <span />
            <a href="#story" onClick={(e) => { e.preventDefault(); setOpen(false); setTimeout(() => go('#story'), 50) }}>Story</a>
            <a className="col-start-2" href={LINKS.instagram} target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener"
          onClick={() => (window as any).trackWhatsAppInquiry?.('mobile_menu')}
          className="m-row absolute inset-x-4 bottom-6 block bg-[var(--paper)] py-3.5 text-center text-[var(--ink)]"
        >
          Book a seat on WhatsApp
        </a>
      </div>
    </>
  )
}
