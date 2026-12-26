import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// A small pill that follows the pointer and reads "Coming soon" over any [data-soon] element.
// On touch screens there is no hover: a tap on a [data-soon] element shows the pill at the tap point for a moment.
export function SoonCursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current!
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })
    let shown = false
    let hideTimer: number | undefined

    const label = (t: Element | null) => t?.closest('[data-soon]')?.getAttribute('data-soon') || ''
    const show = (text: string) => {
      el.textContent = text || 'Coming soon'
      if (!shown) { gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'power2.out' }); shown = true }
    }
    const hide = () => {
      if (shown) { gsap.to(el, { autoAlpha: 0, scale: 0.9, duration: 0.2 }); shown = false }
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      x(e.clientX + 14); y(e.clientY + 16)
      const t = label(e.target as Element)
      t ? show(t) : hide()
    }
    const tap = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return
      const target = (e.target as Element)?.closest('[data-soon]')
      if (!target) return
      gsap.set(el, { x: Math.min(e.clientX - 40, innerWidth - 130), y: e.clientY - 44 })
      show(target.getAttribute('data-soon') || '')
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(hide, 1400)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', tap, { passive: true })
    document.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', tap)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="t-ui pointer-events-none fixed left-0 top-0 z-[100] whitespace-nowrap bg-[var(--paper)] px-[7px] py-[5px] text-[var(--ink)] shadow-[0_1px_0_rgba(0,0,0,.08)]"
      style={{ opacity: 0, visibility: 'hidden', transform: 'scale(.9)', border: '1px solid rgba(0,0,0,.25)' }}
    >
      Coming soon
    </div>
  )
}
