import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Header } from '@/components/Header'
import { SoonCursor } from '@/components/SoonCursor'
import { TermsModal } from '@/components/TermsModal'
import { EmailLink } from '@/components/EmailLink'
import { EPISODES, LINKS, MENU, PORTRAIT, SEATINGS, isReleased, navEpisodes } from '@/data'

gsap.registerPlugin(ScrollTrigger)

const wa = (src: string) => () => (window as any).trackWhatsAppInquiry?.(src)

/* ---------- Loader ---------- */
function Loader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(0)
  useLayoutEffect(() => {
    const o = { v: 0 }
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(o, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => setPct(Math.round(o.v)) })
      .to('.ld-mark', { scale: 0.6, opacity: 0, duration: 0.5, ease: 'power2.in' })
      .to(ref.current, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.1')
    return () => { tl.kill() }
  }, [onDone])
  return (
    <div ref={ref} className="t-ui fixed inset-0 z-[90] flex items-center justify-between bg-[var(--night)] px-4 text-[var(--paper)] md:px-5">
      <span>eightysix</span>
      <img src="/site/mark.png" alt="" className="ld-mark absolute left-1/2 top-1/2 w-[58px] -translate-x-1/2 -translate-y-1/2" />
      <span>{pct}%</span>
    </div>
  )
}

/* ---------- 1. Hero ---------- */
function Hero() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'expo.out', delay: 1.6 })
      gsap.from('.hero-line', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 1.8 })
      gsap.to('.hero-img', { yPercent: 18, scale: 1.06, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-shade', { opacity: 0.75, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="top" ref={root} data-title="Dessert-only private dining" className="relative h-[100svh] overflow-hidden bg-[var(--deep)]">
      <img src="/site/hero.webp" alt="Kaya toast, rebuilt as a plated dessert" className="hero-img photo absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="hero-shade absolute inset-0 bg-[var(--deep)] opacity-20" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent pb-5 pt-40">
        <div className="flex items-end justify-between px-4 text-[var(--paper)] md:px-5">
          <div className="t-ui overflow-hidden">
            <div className="hero-line">Yishun, Singapore</div>
          </div>
          <div className="t-ui hidden overflow-hidden text-right md:block">
            <div className="hero-line">Scroll</div>
          </div>
        </div>
        <h1 className="t-mega mt-3 overflow-hidden px-3 text-[var(--paper)] md:px-4">
          <span className="hero-line block">eightysix</span>
        </h1>
      </div>
    </section>
  )
}

/* ---------- 2. Photo column over giant type, corner specs ---------- */
const COLUMN = ['/site/p-cupcorn.webp', '/site/p-houten.webp', '/site/p-icekacang.webp', '/site/p-rice.webp']
function Column() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 0px)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=260%', scrub: 1, pin: '.col-pin' } })
        tl.fromTo('.col-strip', { yPercent: 8 }, { yPercent: -76, ease: 'none' }, 0)
          .fromTo('.col-word-a', { xPercent: 8 }, { xPercent: -10, ease: 'none' }, 0)
          .fromTo('.col-word-b', { xPercent: -8 }, { xPercent: 10, ease: 'none' }, 0)
          .from('.col-spec', { opacity: 0, y: 10, stagger: 0.04, duration: 0.15 }, 0.05)
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="table" data-light data-title="The table" className="relative bg-[var(--paper)] text-[var(--ink)]">
      <div className="col-pin relative h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="col-word-a t-display whitespace-nowrap">Stall snacks</div>
          <div className="col-word-b t-display whitespace-nowrap">taken apart</div>
        </div>
        <div className="col-strip absolute left-1/2 top-0 w-[min(64vw,300px)] -translate-x-1/2 space-y-[14px] md:w-[min(22vw,330px)]">
          {COLUMN.concat(COLUMN.slice(0, 2)).map((src, i) => (
            <div key={i} className="grain relative aspect-[928/1152] overflow-hidden bg-[#ddd]">
              <img src={src} alt="" loading="lazy" className="photo h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="t-ui pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between md:inset-x-5">
          <div className="space-y-24 md:space-y-40">
            <div className="col-spec">Seats<br />4</div>
            <div className="col-spec">Courses<br />6 + petit fours</div>
          </div>
          <div className="space-y-24 text-right md:space-y-40">
            <div className="col-spec">Per guest<br />S$98</div>
            <div className="col-spec">Seating<br />2 – 2.5 hrs</div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Statement ---------- */
function Statement() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.st-w', { opacity: 0.12, stagger: 0.02, ease: 'none', scrollTrigger: { trigger: '.st-p', start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  const text = 'A dessert-only table in my flat in Yishun. Four seats, one session at a time. I take the stall food I grew up on apart, component by component, and rebuild it with pastry technique.'
  return (
    <section ref={root} data-light data-title="The table" className="bg-[var(--paper)] px-4 pb-[18vh] pt-[16vh] text-[var(--ink)] md:px-5">
      <p className="st-p t-lead mx-auto max-w-[760px] text-center">
        {text.split(' ').map((w, i) => <span key={i} className="st-w">{w} </span>)}
      </p>
      <div className="t-ui mx-auto mt-10 flex max-w-[760px] items-center justify-between gap-4">
        <span>Mon – Sat · 4:00 PM · 7:30 PM</span>
        <a href={LINKS.whatsapp} target="_blank" rel="noopener" onClick={wa('statement')} className="link-u">Book a seat</a>
      </div>
    </section>
  )
}

/* ---------- 4. Steps: pinned, image swaps, giant word swaps, counter ---------- */
const STEPS = [
  { k: 'One kitchen', word: 'Kitchen', img: '/site/v-1.webp', note: 'Everything is made by one person, in one home kitchen.' },
  { k: 'Four seats', word: 'Table', img: '/site/v-2.webp', note: 'One table, one booking. You are the only guests that session.' },
  { k: 'Six courses', word: 'Menu', img: '/site/v-3.webp', note: 'Six plated courses, a small bite before and petit fours after.' },
]
function Steps() {
  const root = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: `+=${STEPS.length * 90}%`, pin: '.sp-pin', scrub: true,
        onUpdate: (s) => setI(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length * 0.999))),
      })
      gsap.fromTo('.sp-frame', { clipPath: 'inset(18% 30% 18% 30%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=70%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  useEffect(() => {
    gsap.fromTo('.sp-word', { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: 'expo.out' })
    gsap.fromTo('.sp-note', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
  }, [i])
  return (
    <section ref={root} data-light data-title="How it runs" className="bg-[var(--paper)] text-[var(--ink)]">
      <div className="sp-pin relative h-[100svh] overflow-hidden">
        <div className="sp-frame absolute left-1/2 top-[13vh] h-[46vh] w-[min(86vw,780px)] -translate-x-1/2 overflow-hidden bg-[#ddd]">
          {STEPS.map((s, k) => (
            <img key={k} src={s.img} alt="" className={`photo absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${k === i ? 'opacity-100' : 'opacity-0'}`} />
          ))}
        </div>
        <div className="t-ui absolute left-4 top-[13vh] hidden space-y-1 md:left-5 md:block">
          {STEPS.map((s, k) => (
            <div key={k} className={`flex gap-3 transition-opacity duration-500 ${k === i ? 'opacity-100' : 'opacity-30'}`}>
              <span>0{k + 1}</span><span>{s.k}</span>
            </div>
          ))}
        </div>
        <div className="t-ui absolute right-4 top-[13vh] hidden text-right md:right-5 md:block">
          <span>0{i + 1}</span><span className="opacity-40"> / 03</span>
        </div>
        <p className="sp-note t-ui absolute inset-x-4 top-[calc(13vh+46vh+18px)] mx-auto max-w-[300px] text-center md:max-w-[340px]">
          <span className="mb-1 block md:hidden">0{i + 1} — {STEPS[i].k}</span>
          {STEPS[i].note}
        </p>
        <div className="absolute inset-x-0 bottom-[3vh] overflow-hidden text-center">
          <div className="sp-word t-mega">{STEPS[i].word}</div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. Scattered photos converge into the booking card ---------- */
const CLOUD = ['/site/g-1.webp', '/site/p-kaya.webp', '/site/g-10.webp', '/site/p-prawn.webp', '/site/g-20.webp', '/site/g-30.webp', '/site/p-cupcorn.webp', '/site/g-s2.webp', '/site/g-s11.webp', '/site/g-bites.webp', '/site/p-houten.webp', '/site/g-doughnut.webp']
function Converge() {
  const root = useRef<HTMLElement>(null)
  const [seat, setSeat] = useState(1)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.cv-card')
      const w = window.innerWidth, h = window.innerHeight
      cards.forEach((c, k) => {
        const a = (k / cards.length) * Math.PI * 2
        gsap.set(c, {
          x: Math.cos(a) * w * gsap.utils.random(0.28, 0.46),
          y: Math.sin(a) * h * gsap.utils.random(0.26, 0.42),
          z: gsap.utils.random(-500, 250),
          rotateY: gsap.utils.random(-50, 50), rotateX: gsap.utils.random(-25, 25), rotateZ: gsap.utils.random(-12, 12),
        })
      })
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=240%', scrub: 1, pin: '.cv-pin' } })
      tl.to('.cv-ring', { rotateY: 40, ease: 'none', duration: 1 }, 0)
        .to(cards, { x: 0, y: 0, z: -900, rotateX: 0, rotateY: 0, rotateZ: 0, opacity: 0, ease: 'power2.in', stagger: 0.03, duration: 1 }, 0.25)
        .fromTo('.cv-white', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power3.out', duration: 0.6 }, 1.05)
        .from('.cv-in', { y: 14, opacity: 0, stagger: 0.05, duration: 0.3 }, 1.35)
    }, root)
    return () => ctx.revert()
  }, [])
  const s = SEATINGS[seat]
  return (
    <section ref={root} id="book" data-title="Book a seat" className="bg-[var(--night)] text-[var(--paper)]">
      <div className="cv-pin relative h-[100svh] overflow-hidden [perspective:1100px]">
        <div className="cv-ring absolute inset-0 [transform-style:preserve-3d]">
          {CLOUD.map((src, k) => (
            <div key={k} className="cv-card absolute left-1/2 top-1/2 -ml-[9vw] -mt-[6vw] w-[18vw] min-w-[120px] overflow-hidden [backface-visibility:hidden]">
              <img src={src} alt="" loading="lazy" className="photo block w-full" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="cv-white w-full max-w-[420px] bg-[var(--paper)] p-4 text-[var(--ink)] md:p-5">
            <div className="cv-in t-ui flex justify-between"><span>The Suka-Suka session</span><span>(Jan – Feb 2027)</span></div>
            <div className="cv-in relative mt-4 aspect-[928/1152] max-h-[34vh] w-full overflow-hidden bg-[#e5e5e5]">
              {SEATINGS.map((x, k) => (
                <img key={k} src={x.img} alt="" className={`photo absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${k === seat ? 'opacity-100' : 'opacity-0'}`} />
              ))}
            </div>
            <div className="cv-in mt-4 grid grid-cols-3 gap-2">
              {SEATINGS.map((x, k) => (
                <button key={k} onClick={() => setSeat(k)} className={`t-ui border py-2 transition-colors ${k === seat ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]' : 'border-black/20 hover:border-black/60'}`}>
                  ({x.k})
                </button>
              ))}
            </div>
            <div className="cv-in t-ui mt-4 flex justify-between"><span>{s.name}</span><span>{s.time}</span></div>
            <div className="cv-in t-ui mt-1 flex justify-between opacity-60"><span>50% deposit holds the date</span><span>Mon – Sat</span></div>
            <a href={LINKS.whatsapp} target="_blank" rel="noopener" onClick={wa('booking_card')} className="cv-in t-ui mt-4 flex justify-between bg-[var(--ink)] px-3 py-3 text-[var(--paper)] transition-opacity hover:opacity-85">
              <span>Book on WhatsApp</span><span>S$98 / guest</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 6. Menu V2 ---------- */
function Menu() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.mn-row').forEach((r) => {
        gsap.from(r, { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 92%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="menu" data-light data-title="Menu V2" className="bg-[var(--paper)] px-4 py-[16vh] text-[var(--ink)] md:px-5">
      <div className="t-ui mb-10 flex justify-between"><span>Menu (V2)</span><span>Runs to Feb 2027</span></div>
      <ol className="border-t border-black/15">
        {MENU.map((m) => (
          <li key={m.k} className="mn-row grid grid-cols-[64px_1fr] items-baseline gap-4 border-b border-black/15 py-4 md:grid-cols-[180px_1fr] md:py-5">
            <span className="t-ui">{m.k}</span>
            <span className="text-[clamp(22px,3.4vw,50px)] uppercase leading-[0.95] tracking-[-0.01em]">{m.name}</span>
          </li>
        ))}
      </ol>
      <p className="t-ui mt-8 max-w-[460px]">Tell me about allergies when you book.</p>
    </section>
  )
}

/* ---------- 7. Odd but works: dark collection ---------- */
function Odd() {
  const root = useRef<HTMLElement>(null)
  const eps = navEpisodes()
  const released = EPISODES.filter((e) => isReleased(e)).length
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.od-giant', { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.od-card', { y: 60, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.od-grid', start: 'top 85%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  const fmt = (d: string) => new Date(d + 'T00:00:00+08:00').toLocaleDateString('en-SG', { day: 'numeric', month: 'short' })
  return (
    <section ref={root} id="odd" data-title="Odd but works" className="overflow-hidden bg-[var(--night)] px-4 pb-[14vh] pt-[16vh] text-[var(--paper)] md:px-5">
      <div className="od-giant t-mega flex items-start justify-center gap-[3vw] whitespace-nowrap">
        <span>Odd</span><span>but works</span><span className="t-ui self-start pt-[1vw]">({EPISODES.length})</span>
      </div>
      <div className="t-ui mt-14 flex justify-between">
        <span>Series ({String(released).padStart(2, '0')}/{EPISODES.length} out):</span>
        <span className="hidden md:block">Pairings that shouldn't work, plated</span>
      </div>
      <div className="od-grid mt-4 grid grid-cols-1 gap-[14px] md:grid-cols-3">
        {eps.map((e, k) => {
          const out = isReleased(e)
          const img = ['/site/g-s2.webp', '/site/g-20.webp', '/site/g-30.webp'][k]
          const inner = (
            <>
              <div className="relative aspect-[4/5] overflow-hidden bg-black/30">
                <img src={img} alt="" loading="lazy" style={out ? undefined : { filter: 'blur(18px) brightness(.5)', transform: 'scale(1.15)' }} className="photo h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                {!out && <span className="t-ui absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/50 px-2 py-1">{fmt(e.release)}</span>}
              </div>
              <div className="t-ui mt-3 grid grid-cols-[1fr_auto] gap-y-0.5">
                <span>E.{String(e.n).padStart(2, '0')} {e.dessert}</span>
                <span>{out ? 'Watch' : 'Soon'}</span>
                <span className="opacity-50">{e.pairing}</span>
              </div>
            </>
          )
          return out ? (
            <a key={e.n} href={LINKS.series} target="_blank" rel="noopener" className="od-card group block">{inner}</a>
          ) : (
            <div key={e.n} className="od-card group" data-soon="Coming soon">{inner}</div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- 8. Book + story ---------- */
function Story() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.sy-img', { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="story" data-title="Story" className="bg-[var(--night)] px-4 pb-[10vh] text-[var(--paper)] md:px-5">
      <div className="grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-[1fr_1fr] md:gap-5">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-[78vh]">
          {PORTRAIT ? (
            <img src={PORTRAIT} alt="Ewan in the eightysix kitchen" loading="lazy" className="sy-img photo absolute inset-0 h-[120%] w-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-white/15 bg-white/[.04]">
              <img src="/site/mark-white.png" alt="" className="w-[44px] opacity-25" />
              <span className="t-ui opacity-40">Portrait</span>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-between gap-14">
          <div>
            <div className="t-ui mb-6 opacity-60">Who's cooking</div>
            <p className="t-lead max-w-[520px]">I'm Ewan. I cook, plate, wash up and answer the WhatsApp. eightysix is me taking kopitiam and pasar malam snacks seriously.</p>
          </div>
          <div id="book-pdf" className="border-t border-white/15 pt-6">
            <div className="t-ui flex justify-between"><span>03 · The book</span><span>US$19.99</span></div>
            <div className="mt-4 text-[clamp(30px,4vw,58px)] uppercase leading-[0.9]">Flavor &amp; Textures</div>
            <p className="t-ui mt-4 max-w-[380px] opacity-70">The odd end of my menu notes, written down so you can make them at home. What the right texture looks like, what the wrong one looks like, and why.</p>
            {LINKS.book ? (
              <a href={LINKS.book} target="_blank" rel="noopener" className="t-ui link-u mt-6 inline-block">Get the book</a>
            ) : (
              <span data-soon="Coming soon" className="t-ui mt-6 inline-block cursor-default opacity-60">Coming soon</span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 9. Footer ---------- */
function Footer({ onTerms }: { onTerms: () => void }) {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ft-big > *', { yPercent: 100, duration: 1.4, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: '.ft-big', start: 'top 95%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <footer ref={root} id="contact" data-title="Contact" className="t-ui overflow-hidden bg-[var(--deep)] px-4 pt-[9vh] text-[var(--paper)] md:px-5">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div className="space-y-1">
          <div className="opacity-50">Book</div>
          <a href={LINKS.whatsapp} target="_blank" rel="noopener" onClick={wa('footer')} className="block hover:opacity-50">WhatsApp +65 8995 3081</a>
          <EmailLink email={LINKS.email} className="block" showActions={false} />
        </div>
        <div className="space-y-1">
          <div className="opacity-50">Follow</div>
          <a href={LINKS.instagram} target="_blank" rel="noopener" className="block hover:opacity-50">@eightysix_dining</a>
        </div>
        <div className="space-y-1">
          <div className="opacity-50">Where</div>
          <div>Yishun, Singapore</div>
        </div>
        <div className="space-y-1 md:text-right">
          <div className="opacity-50">Small print</div>
          <button onClick={onTerms} className="block hover:opacity-50 md:ml-auto">Booking policies</button>
          <a href="/privacy-policy.html" className="block hover:opacity-50">Privacy</a>
        </div>
      </div>
      <div className="mt-[10vh] flex items-end justify-between gap-4 pb-2">
        <img src="/site/mark-white.png" alt="" className="w-[8vw] min-w-[44px]" />
        <span className="opacity-50">© {new Date().getFullYear()} eightysix</span>
      </div>
      <div className="ft-big t-mega overflow-hidden whitespace-nowrap pb-[1.2vw] pt-[1vw] text-center text-[17.5vw] leading-[0.9]">
        <span className="inline-block">eightysix</span>
      </div>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [terms, setTerms] = useState(false)

  // Old routes redirect here with anchors; scroll to them once the loader is gone.
  useEffect(() => {
    if (!ready) return
    const map: Record<string, string> = { '/experience': '#menu', '/reservations': '#book', '/reservation': '#book', '/story': '#story', '/contact': '#contact' }
    const t = map[location.pathname.toLowerCase().replace(/\/$/, '')] || (location.hash && location.hash !== '#' ? location.hash : '')
    const alias: Record<string, string> = { '#local-menu': '#menu', '#reservation': '#book' }
    const target = alias[t] || t
    if (target) setTimeout(() => (window as any).lenis?.scrollTo(target, { duration: 1.4 }), 200)
    ScrollTrigger.refresh()
  }, [ready])

  return (
    <>
      <SmoothScroll />
      {!ready && <Loader onDone={() => setReady(true)} />}
      <Header />
      <SoonCursor />
      <main>
        <Hero />
        <Column />
        <Statement />
        <Steps />
        <Converge />
        <Menu />
        <Odd />
        <Story />
      </main>
      <Footer onTerms={() => setTerms(true)} />
      <TermsModal isOpen={terms} onClose={() => setTerms(false)} />
    </>
  )
}
