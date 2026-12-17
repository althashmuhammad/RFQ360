import { useEffect, useId, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, FormEvent, RefObject, SVGProps } from 'react'

const features = [
  { title: 'Personalized Walkthrough', description: 'Tailored to your business', icon: 'calendar', position: 'xl:left-[11%] xl:top-[3vw] xl:w-[20%]', detail: 'Walk through your procurement process, from receiving an RFQ to preparing a quote and managing the resulting order.' },
  { title: 'Live Demo', description: 'See RFQ360 Pro in action', icon: 'bolt', position: 'xl:left-[41%] xl:top-0 xl:w-[18%]', detail: 'Follow a sample RFQ as it moves through quotation, review, and purchase order management.' },
  { title: 'Implementation Plan', description: 'Timeline, setup and integration', icon: 'layers', position: 'xl:right-[11%] xl:top-[3vw] xl:w-[20%]', detail: 'Discuss rollout milestones, data setup, integration requirements, and how to prepare your team for launch.' },
  { title: 'Explore Key Features', description: 'RFQ, Quote, PO, Contracts & more', icon: 'play', position: 'xl:left-[3%] xl:top-[12.5vw] xl:w-[20%]', detail: 'Explore how RFQs, quotations, purchase orders, and contracts fit together in one commercial workflow.' },
  { title: 'Talk to Our Experts', description: 'Get answers to your questions', icon: 'headset', position: 'xl:right-[3%] xl:top-[12.5vw] xl:w-[20%]', detail: 'Bring questions about approvals, sourcing, integrations, or how RFQ360 Pro could fit your business.' },
] as const

const navigation = [
  { label: 'Products', items: [
    { title: 'RFQ Management', detail: 'Capture requirements and organize incoming requests for quotation.' },
    { title: 'Quotations', detail: 'Prepare and review commercial quotes before sending them to customers.' },
    { title: 'Purchase Orders & Contracts', detail: 'Keep purchase orders and contract terms connected to your commercial workflow.' },
  ] },
  { label: 'Solutions', items: [
    { title: 'Procurement Teams', detail: 'Keep sourcing requests, supplier responses, and purchase decisions organized.' },
    { title: 'Commercial Teams', detail: 'Coordinate quoting, approvals, and order handoffs across your team.' },
  ] },
  { label: 'Industries', items: [
    { title: 'Trading', detail: 'Manage requests and quotes across suppliers and customers.' },
    { title: 'Distribution', detail: 'Coordinate sourcing, pricing, and purchase orders across your distribution workflow.' },
    { title: 'Industrial Supply', detail: 'Track detailed requirements and commercial terms for industrial orders.' },
  ] },
  { label: 'Resources', items: [features[0], features[2], features[4]] },
]

const iconPaths: Record<string, React.ReactNode> = {
  arrow: <><path d="M3 12h17m-7-7 7 7-7 7" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  calendar: <><rect x="2.5" y="5" width="19" height="17" rx="2.3" /><path d="M7 2.5v5m10-5v5M3 10h18" /><path d="M7 14h.1m4.9 0h.1m4.9 0h.1M7 18h.1m4.9 0h.1m4.9 0h.1" strokeWidth="2.8" /></>,
  bolt: <path d="M14.8 2.5 5 13.6h6.4l-2.1 8L19 10.4h-6.2l2-7.9Z" />,
  layers: <><path d="m2 8 10-5.5L22 8l-10 5.5L2 8Zm0 5 10 5.5L22 13M2 17.5 12 23l10-5.5" /></>,
  play: <><path d="M5 4.5c0-.8.8-1.2 1.5-.8l13 7.5a.9.9 0 0 1 0 1.6l-13 7.5c-.7.4-1.5 0-1.5-.8v-15Z" /><path d="m10 9.5 4 2.5-4 2.5z" /></>,
  headset: <><path d="M3.5 12v-1a8.5 8.5 0 0 1 17 0v1m0 5c0 2-1.8 4-5.5 4h-1.5" /><rect x="1.5" y="11.5" width="4.5" height="6.5" rx="2" /><rect x="18" y="11.5" width="4.5" height="6.5" rx="2" /><rect x="10" y="19.5" width="4.5" height="3" rx="1.5" /></>,
}

function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{iconPaths[name]}</svg>
}

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ───────────────────────── Liquid glass button ───────────────────────── */

type LiquidProps = ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'lg' }

function LiquidButton({ children, className = '', size = 'lg', onPointerEnter, onPointerLeave, onPointerMove, onFocus, onBlur, ...props }: LiquidProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const hovering = useRef(false)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const [box, setBox] = useState({ w: size === 'lg' ? 240 : 160, h: size === 'lg' ? 60 : 44 })
  const [liquid, setLiquid] = useState({ x: 0, y: 0, on: false, jump: true })
  const [glint, setGlint] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(() => setBox({ w: el.offsetWidth, h: el.offsetHeight }))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function local(event: { clientX: number; clientY: number }) {
    const rect = ref.current!.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  // Snap the liquid to the entry point (no travel), then let it flood outward on the next frames.
  function fill(x: number, y: number) {
    hovering.current = true
    setLiquid({ x, y, on: false, jump: true })
    setGlint({ x, y })
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (hovering.current) setLiquid((current) => ({ ...current, on: true, jump: false }))
    }))
  }

  function drain(x: number, y: number) {
    hovering.current = false
    setLiquid({ x, y, on: false, jump: false })
  }

  const { w, h } = box
  const { x, y, on, jump } = liquid
  const reach = Math.hypot(w, h)
  // Satellite drops race to the top, bottom, left and right borders before the main body fills.
  const targets = [
    [Math.min(w - h * 0.5, x + w * 0.14), -h * 0.08],
    [Math.max(h * 0.5, x - w * 0.14), h * 1.08],
    [h * 0.28, h / 2],
    [w - h * 0.28, h / 2],
  ]
  const sizing = size === 'lg' ? 'min-h-14 px-9 text-[17px] gap-3' : 'h-11 px-5 text-[15px] gap-2'

  return (
    <button
      ref={ref}
      type="button"
      {...props}
      onPointerEnter={(event) => { const p = local(event); fill(p.x, p.y); onPointerEnter?.(event) }}
      onPointerMove={(event) => { setGlint(local(event)); onPointerMove?.(event) }}
      onPointerLeave={(event) => { const p = local(event); drain(p.x, p.y); onPointerLeave?.(event) }}
      onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) fill(w / 2, h / 2); onFocus?.(event) }}
      onBlur={(event) => { if (hovering.current) drain(w / 2, h / 2); onBlur?.(event) }}
      className={`group/liquid relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/80 bg-white/40 font-semibold tracking-[-.01em] backdrop-blur-xl backdrop-saturate-[180%] shadow-[inset_0_1px_1px_#ffffff,inset_0_-10px_18px_-10px_#7c3aed55,0_12px_32px_-12px_#6d28d999] transition-[scale,box-shadow,color] duration-500 ease-spring motion-safe:active:scale-[.97] active:duration-150 ${on ? 'text-white shadow-[inset_0_1px_1px_#ffffffcc,0_18px_40px_-12px_#6d28d9b3]' : 'text-purple-strong'} ${sizing} ${className}`}
    >
      <svg className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id={`goo-${uid}`} x="-30%" y="-80%" width="160%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={h * 0.15} result="blur" />
            <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
          <linearGradient id={`liquid-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w * 0.35} y2={h}>
            <stop stopColor="#9d6bff" /><stop offset=".5" stopColor="#6d28d9" /><stop offset="1" stopColor="#5414c9" />
          </linearGradient>
        </defs>
        <g filter={`url(#goo-${uid})`} fill={`url(#liquid-${uid})`}>
          <g style={{ transform: `translate(${x}px, ${y}px)`, transition: jump ? 'none' : 'transform 700ms var(--ease-ios)' }}>
            <circle r={reach} style={{ transform: `scale(${on ? 1 : 0})`, transition: `transform ${on ? 820 : 520}ms var(--ease-ios) ${on ? 110 : 0}ms` }} />
          </g>
          {targets.map(([tx, ty], index) => (
            <g key={index} style={{ transform: `translate(${on ? tx : x}px, ${on ? ty : y}px)`, transition: jump ? 'none' : `transform ${on ? 560 + index * 70 : 420}ms ${on ? 'var(--ease-spring)' : 'var(--ease-ios)'} ${on ? index * 45 : 0}ms` }}>
              <g style={{ transform: `scale(${on ? 1 : 0})`, transition: `transform ${on ? 380 : 360}ms var(--ease-ios) ${on ? index * 45 : 0}ms` }}>
                <circle r={h * 0.4} style={{ animation: on ? `liquid-wobble 1.4s ease-in-out ${index * 0.12}s infinite` : 'none' }} />
              </g>
            </g>
          ))}
        </g>
      </svg>
      {/* Specular glint that trails the cursor through the liquid */}
      <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 -z-10 size-28 rounded-full bg-[radial-gradient(circle,#ffffffb0,transparent_65%)] mix-blend-soft-light blur-md" style={{ transform: `translate(${glint.x - 56}px, ${glint.y - 56}px)`, opacity: on ? 1 : 0, transition: 'transform 600ms var(--ease-ios), opacity 400ms var(--ease-ios)', animation: on ? 'liquid-glint 2.4s ease-in-out infinite' : 'none' }} />
      {/* Glass sheen on top of the liquid */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-px h-[46%] rounded-full bg-[linear-gradient(180deg,#ffffffb3,#ffffff00)] opacity-80" />
      <span className={`relative inline-flex items-center gap-[inherit] transition-[color,text-shadow] duration-500 ease-ios ${on ? '[text-shadow:0_1px_8px_#3b0a8a55]' : ''}`}>{children}</span>
    </button>
  )
}

/* ───────────────────────── Wireframe globe ───────────────────────── */

const CX = 800, CY = 529, R = 349, TAU = Math.PI * 2, DEG = Math.PI / 180
const sphere = (lat: number, lon: number) => [Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG)]
const wireLines: number[][][] = []
for (let lat = -75; lat <= 75; lat += 15) { const line = []; for (let lon = 0; lon <= 360; lon += 3) line.push(sphere(lat, lon)); wireLines.push(line) }
for (let lon = 0; lon < 360; lon += 15) { const line = []; for (let lat = -90; lat <= 90; lat += 3) line.push(sphere(lat, lon)); wireLines.push(line) }
const lineStyles = ['rgba(124,77,255,.09)', 'rgba(124,77,255,.26)', 'rgba(118,64,245,.44)', 'rgba(108,48,232,.66)']

function WireGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = prefersReducedMotion()
    const baseTilt = 0.42
    const autoSpin = reduce ? 0 : 0.13 // rad per second (~7.5°/s)
    const state = { yaw: 0.6, pitch: baseTilt, vYaw: autoSpin, vPitch: 0, dragging: false, lastX: 0, lastY: 0, lastT: 0 }
    let scale = 1, dpr = 1, raf = 0, last = 0, visible = true

    function draw() {
      ctx!.clearRect(0, 0, 1600, 900)
      const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw), cp = Math.cos(state.pitch), sp = Math.sin(state.pitch)

      const atmosphere = ctx!.createRadialGradient(CX, CY, R * 0.92, CX, CY, R * 1.38)
      atmosphere.addColorStop(0, 'rgba(167,139,250,.42)'); atmosphere.addColorStop(.45, 'rgba(196,170,255,.18)'); atmosphere.addColorStop(1, 'rgba(240,232,255,0)')
      ctx!.fillStyle = atmosphere; ctx!.beginPath(); ctx!.arc(CX, CY, R * 1.38, 0, TAU); ctx!.fill()

      const body = ctx!.createRadialGradient(CX, CY - R * 0.75, 0, CX, CY, R)
      body.addColorStop(0, 'rgba(255,255,255,.9)'); body.addColorStop(.42, 'rgba(240,234,255,.62)'); body.addColorStop(.86, 'rgba(205,190,255,.42)'); body.addColorStop(1, 'rgba(255,255,255,.7)')
      ctx!.fillStyle = body; ctx!.beginPath(); ctx!.arc(CX, CY, R, 0, TAU); ctx!.fill()

      // Bucket every segment by depth so the far side fades and the near side reads crisp.
      const paths = lineStyles.map(() => new Path2D())
      for (const line of wireLines) {
        let px = 0, py = 0, pz = 0
        line.forEach(([x, y, z], index) => {
          const rx = x * cy + z * sy, rz = -x * sy + z * cy
          const ry = y * cp - rz * sp, depth = y * sp + rz * cp
          const X = CX + R * rx, Y = CY - R * ry
          if (index > 0) {
            const mid = (depth + pz) / 2
            const path = paths[mid < 0 ? 0 : mid < 0.35 ? 1 : mid < 0.7 ? 2 : 3]
            path.moveTo(px, py); path.lineTo(X, Y)
          }
          px = X; py = Y; pz = depth
        })
      }
      ctx!.lineWidth = 1.05 / scale
      ctx!.lineCap = 'round'
      paths.forEach((path, index) => { ctx!.strokeStyle = lineStyles[index]; ctx!.stroke(path) })

      ctx!.save()
      ctx!.shadowColor = 'rgba(168,85,247,.6)'; ctx!.shadowBlur = 26 * dpr
      ctx!.strokeStyle = 'rgba(255,255,255,.95)'; ctx!.lineWidth = 2.2 / scale
      ctx!.beginPath(); ctx!.arc(CX, CY, R, 0, TAU); ctx!.stroke()
      ctx!.restore()

      const shine = ctx!.createRadialGradient(CX - R * 0.1, CY - R * 0.92, 0, CX - R * 0.1, CY - R * 0.92, R * 0.55)
      shine.addColorStop(0, 'rgba(255,255,255,.75)'); shine.addColorStop(1, 'rgba(255,255,255,0)')
      ctx!.fillStyle = shine; ctx!.beginPath(); ctx!.arc(CX, CY, R, 0, TAU); ctx!.fill()
    }

    function resize() {
      const width = canvas!.clientWidth
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      scale = width / 1600
      canvas!.width = Math.round(width * dpr)
      canvas!.height = Math.round(canvas!.clientHeight * dpr)
      ctx!.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0)
      draw()
    }

    function frame(time: number) {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0
      last = time
      if (!state.dragging) {
        const friction = Math.pow(0.95, dt * 60)
        state.vYaw = autoSpin + (state.vYaw - autoSpin) * friction
        state.vPitch *= friction
        state.yaw += state.vYaw * dt
        state.pitch += state.vPitch * dt
        state.pitch += (baseTilt - state.pitch) * (1 - Math.pow(0.985, dt * 60))
        state.pitch = Math.max(-1.4, Math.min(1.4, state.pitch))
      }
      draw()
      raf = requestAnimationFrame(frame)
    }
    const start = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    function onSphere(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect()
      return Math.hypot(event.clientX - rect.left - CX * scale, event.clientY - rect.top - CY * scale) <= R * scale * 1.04
    }
    function down(event: PointerEvent) {
      if (!onSphere(event)) return
      state.dragging = true
      state.lastX = event.clientX; state.lastY = event.clientY; state.lastT = performance.now()
      state.vYaw = 0; state.vPitch = 0
      canvas!.setPointerCapture(event.pointerId)
      canvas!.style.cursor = 'grabbing'
      start()
    }
    function move(event: PointerEvent) {
      if (!state.dragging) { canvas!.style.cursor = onSphere(event) ? 'grab' : ''; return }
      const now = performance.now(), dt = Math.max((now - state.lastT) / 1000, 0.008)
      const dYaw = (event.clientX - state.lastX) / (R * scale)
      const dPitch = (event.clientY - state.lastY) / (R * scale)
      state.yaw += dYaw
      state.pitch = Math.max(-1.4, Math.min(1.4, state.pitch + dPitch))
      state.vYaw = state.vYaw * 0.4 + (dYaw / dt) * 0.6
      state.vPitch = state.vPitch * 0.4 + (dPitch / dt) * 0.6
      state.lastX = event.clientX; state.lastY = event.clientY; state.lastT = now
    }
    function up(event: PointerEvent) {
      if (!state.dragging) return
      state.dragging = false
      if (performance.now() - state.lastT > 90) { state.vYaw = autoSpin; state.vPitch = 0 }
      if (canvas!.hasPointerCapture(event.pointerId)) canvas!.releasePointerCapture(event.pointerId)
      canvas!.style.cursor = 'grab'
    }

    const resizer = new ResizeObserver(resize)
    resizer.observe(canvas)
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop() })
    watcher.observe(canvas)
    const visibility = () => { if (document.hidden) stop(); else start() }
    document.addEventListener('visibilitychange', visibility)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    resize()
    start()
    return () => {
      stop()
      resizer.disconnect()
      watcher.disconnect()
      document.removeEventListener('visibilitychange', visibility)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="absolute top-0 left-1/2 aspect-[16/9] w-[max(100%,950px)] -translate-x-1/2 [perspective:1400px]">
      <div className="absolute inset-0 will-change-transform" style={{ transform: 'translate3d(calc(var(--px) * 18px), calc(var(--sy) * 0.25px + var(--py) * 12px), 0) rotateY(calc(var(--px) * 4deg)) rotateX(calc(var(--py) * -3deg)) scale(calc(1 - var(--sy) * 0.00015))' }}>
        <canvas ref={canvasRef} aria-label="Wireframe globe. Drag to rotate." role="img" className="pointer-events-auto absolute inset-0 size-full touch-pan-y select-none" />
        <svg className="pointer-events-none absolute inset-0 hidden size-full overflow-visible xl:block" viewBox="0 0 1600 900" aria-hidden="true">
          <defs>
            <linearGradient id="orbit" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8860e6" stopOpacity=".6" /><stop offset="1" stopColor="#a188de" stopOpacity=".2" /></linearGradient>
            <linearGradient id="node" x2="1" y2="1"><stop stopColor="#c67aff" /><stop offset="1" stopColor="#6522e3" /></linearGradient>
            <filter id="nodeGlow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <path d="M240 470C305 250 535 100 800 100s495 150 560 370" fill="none" stroke="url(#orbit)" strokeWidth="1.1" strokeDasharray="3 6" />
          {[[338, 285], [520, 160], [800, 100], [1080, 160], [1262, 285]].map(([cx, cy]) => (
            <g key={cx} transform={`translate(${cx} ${cy})`}>
              <circle r="11" cy="3" fill="#a04de9" opacity=".55" filter="url(#nodeGlow)" />
              <circle r="9" fill="#fffbff" /><circle r="4.5" fill="url(#node)" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}

/* ───────────────────────── Parallax ───────────────────────── */

// Writes eased pointer (-1..1) and scroll offsets to CSS variables, so layers move without React re-renders.
function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let targetX = 0, targetY = 0, x = 0, y = 0, scroll = window.scrollY, smoothScroll = scroll, raf = 0
    function tick() {
      x += (targetX - x) * 0.07
      y += (targetY - y) * 0.07
      smoothScroll += (scroll - smoothScroll) * 0.18
      el!.style.setProperty('--px', x.toFixed(4))
      el!.style.setProperty('--py', y.toFixed(4))
      el!.style.setProperty('--sy', smoothScroll.toFixed(2))
      raf = Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(scroll - smoothScroll) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetX = event.clientX / window.innerWidth * 2 - 1
      targetY = event.clientY / window.innerHeight * 2 - 1
      kick()
    }
    const onScroll = () => { scroll = window.scrollY; kick() }
    window.addEventListener('pointermove', pointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [ref])
}

function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#fdfbff_0%,transparent_58%),radial-gradient(ellipse_at_85%_0%,#d9d2fd_0%,transparent_50%),radial-gradient(ellipse_at_12%_4%,#ebe1fc_0%,transparent_52%),linear-gradient(170deg,#f5f0fd,#f3f1ff_50%,#e6defa_80%,#efeeff)]" />
      <div className="absolute inset-0 animate-[ambient_11s_ease-in-out_infinite_alternate] bg-[radial-gradient(ellipse_at_50%_88%,#d9c3fd88,transparent_55%),radial-gradient(ellipse_at_95%_60%,#d6cffc88,transparent_45%),radial-gradient(ellipse_at_6%_55%,#f1e6ff,transparent_35%)]" />
    </div>
  )
}

const glass = 'border border-white/70 bg-white/40 bg-[linear-gradient(160deg,#ffffff52,transparent_50%,#ffffff1f)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_#ffffffe6,inset_0_-1px_2px_#ffffff80,0_20px_60px_-20px_#5e35b433]'
const press = 'cursor-pointer transition-[scale,translate,background-color,box-shadow,filter,color] duration-[380ms] ease-glide active:duration-120 active:ease-press motion-safe:active:scale-[.97]'
const purpleButton = `inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#7940db]/55 bg-[linear-gradient(180deg,#8954eb_0%,#7027dd_49%,#5514c8_100%)] font-semibold text-white shadow-[inset_0_1px_2px_#f9e6ffa8,inset_0_-2px_4px_#48059c55,0_9px_20px_#6526d84d] hover:brightness-108 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${press}`
const frostedMenu = 'border border-white/90 bg-[#f8f4ff]/90 bg-[linear-gradient(155deg,#ffffffaf,transparent_70%)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_2px_#ffffffda,0_24px_60px_-18px_#5821ab40]'
const menuGlide = 'origin-top transition-[opacity,translate,scale,visibility] duration-[340ms] ease-glide'
const menuPose = (open: boolean) => open ? 'visible opacity-100' : 'invisible opacity-0 motion-safe:-translate-y-2 motion-safe:scale-[.975]'
const depth = (x: number, y: number): CSSProperties => ({ transform: `translate3d(calc(var(--px) * ${x}px), calc(var(--py) * ${y}px), 0)` })
type Detail = { title: string; detail: string }
type DialogState = { kind: 'detail'; item: Detail } | { kind: 'demo' | 'login' }

export default function App() {
  const [menu, setMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [panel, setPanel] = useState<DialogState | null>(null)
  const [focusArea, setFocusArea] = useState('')
  const [preview, setPreview] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  useParallax(mainRef)

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenu(null)
        setMobileOpen(false)
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || dialogRef.current?.open) return
      if (menu) { setMenu(null); menuTriggerRef.current?.focus() }
      else if (mobileOpen) { setMobileOpen(false); mobileTriggerRef.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, mobileOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!panel || !dialog) return
    if (!dialog.open) dialog.showModal()
    titleRef.current?.focus()
  }, [panel, preview])

  function openPanel(next: DialogState, trigger: HTMLElement) {
    triggerRef.current = mobileOpen ? mobileTriggerRef.current : menu ? menuTriggerRef.current : trigger
    setMenu(null)
    setMobileOpen(false)
    setPreview(false)
    setFocusArea('')
    setPanel(next)
  }

  function previewDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPreview(true)
  }

  function dropdown(group: typeof navigation[number], mobile: boolean) {
    const expanded = menu === `${mobile ? 'mobile' : 'desktop'}-${group.label}`
    const id = `${mobile ? 'mobile' : 'desktop'}-${group.label.toLowerCase()}`
    return (
      <div key={group.label} className="relative">
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={(event) => { menuTriggerRef.current = event.currentTarget; setMenu(expanded ? null : `${mobile ? 'mobile' : 'desktop'}-${group.label}`) }} className={`flex min-h-11 items-center gap-1 rounded-full font-medium text-ink/80 hover:text-purple-strong ${press} ${mobile ? 'w-full justify-between px-4 text-left' : 'px-2 text-[15px]'} ${expanded ? 'text-purple-strong' : ''}`}>
          {group.label}<Icon name="chevron" className={`size-3.5 opacity-70 transition-[rotate] duration-[340ms] ease-glide ${expanded ? 'rotate-180' : ''}`} />
        </button>
        <div id={id} inert={!expanded} className={mobile ? `grid transition-[grid-template-rows,opacity] duration-[340ms] ease-glide ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}` : `absolute top-full left-1/2 mt-3 w-60 -translate-x-1/2 rounded-3xl ${frostedMenu} ${menuGlide} ${menuPose(expanded)}`}>
          <div className={mobile ? 'min-h-0 overflow-hidden' : ''}>
            <ul className={mobile ? 'space-y-1 px-2 pt-1 pb-2' : 'p-2'}>
              {group.items.map((item) => <li key={item.title}><button type="button" onClick={(event) => openPanel({ kind: 'detail', item }, event.currentTarget)} className={`min-h-11 w-full rounded-2xl px-3 py-2 text-left text-sm font-medium hover:bg-[#eae0ff] hover:text-purple-strong ${press}`}>{item.title}</button></li>)}
            </ul>
          </div>
        </div>
      </div>
    )
  }

  const news = { title: "What's New", detail: 'Explore the RFQ360 Pro experience, from RFQs and quotations to purchase orders and contracts.' }

  return (
    <main ref={mainRef} id="top" style={{ '--px': 0, '--py': 0, '--sy': 0 } as CSSProperties} className="relative isolate flex min-h-svh flex-col overflow-hidden rounded-b-[clamp(36px,5vw,80px)] border-b border-white bg-[#F8F5FF]">
      <Backdrop />
      <header ref={headerRef} className={`relative z-20 mx-auto mt-4 flex h-16 w-[calc(100%-2rem)] max-w-[1200px] items-center justify-between gap-3 rounded-full pr-2.5 pl-5 sm:mt-6 sm:pl-6 ${glass}`}>
        <a href="#top" aria-label="RFQ360 Pro home" onClick={() => { setMobileOpen(false); setMenu(null) }} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full">
          <svg viewBox="0 0 58 46" className="h-7 w-9" fill="none" aria-hidden="true">
            <defs><linearGradient id="logoPurple" x1="0" x2=".55" y1="0" y2="1"><stop stopColor="#bf63fa" /><stop offset="1" stopColor="#5421d9" /></linearGradient></defs>
            <circle cx="29" cy="23" r="18" stroke="url(#logoPurple)" strokeWidth="3" />
            <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" stroke="#f0e6ff" strokeWidth="6" />
            <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" stroke="url(#logoPurple)" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          <span className="text-[19px] leading-none font-bold tracking-[-.04em]">RFQ360</span>
          <span className="self-start rounded-full bg-[linear-gradient(#8c46ea,#5814c5)] px-1.5 py-px text-[10px] leading-tight font-bold tracking-wide text-white shadow-[0_3px_8px_#7443d34d]">PRO</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {navigation.map((group) => dropdown(group, false))}
          <button type="button" onClick={(event) => openPanel({ kind: 'detail', item: news }, event.currentTarget)} className="min-h-11 rounded-full px-2 text-[15px] font-medium text-ink/80 transition hover:text-purple-strong">{news.title}</button>
        </nav>
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <button type="button" onClick={(event) => openPanel({ kind: 'login' }, event.currentTarget)} className={`h-11 rounded-full px-5 text-[15px] font-medium text-ink/80 hover:bg-white/60 hover:text-ink ${press}`}>Login</button>
          <LiquidButton size="sm" onClick={(event) => openPanel({ kind: 'demo' }, event.currentTarget)}>Request a Demo</LiquidButton>
        </div>
        <button ref={mobileTriggerRef} type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => { setMobileOpen(!mobileOpen); setMenu(null) }} className={`grid size-11 place-items-center rounded-full border border-white bg-white/45 text-purple-strong xl:hidden ${press}`}>
          <Icon name="menu" className={`col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ${mobileOpen ? 'opacity-0 motion-safe:rotate-45' : 'opacity-100'}`} />
          <Icon name="close" className={`col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ${mobileOpen ? 'opacity-100' : 'opacity-0 motion-safe:-rotate-45'}`} />
        </button>
        <nav aria-label="Mobile navigation" id="mobile-nav" inert={!mobileOpen} className={`absolute top-full right-0 left-0 mt-3 max-h-[70svh] overflow-y-auto overscroll-contain rounded-[28px] p-3 xl:hidden ${frostedMenu} ${menuGlide} ${menuPose(mobileOpen)}`}>
          {navigation.map((group) => dropdown(group, true))}
          <button type="button" onClick={(event) => openPanel({ kind: 'detail', item: news }, event.currentTarget)} className="min-h-11 w-full rounded-full px-4 text-left font-medium hover:bg-white">{news.title}</button>
          <div className="mt-2 flex flex-wrap gap-2 border-t border-[#e9deff] p-2">
            <button type="button" onClick={(event) => openPanel({ kind: 'login' }, event.currentTarget)} className="min-h-11 rounded-full bg-white px-5 font-medium">Login</button>
            <LiquidButton size="sm" onClick={(event) => openPanel({ kind: 'demo' }, event.currentTarget)}>Request a Demo</LiquidButton>
          </div>
        </nav>
      </header>

      <section aria-labelledby="hero-title" className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 text-center sm:px-8 sm:pt-24 xl:pt-[4.5vw]" style={depth(-6, -5)}>
        <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-[inset_0_1px_0_#fff] backdrop-blur-xl">
          <span className="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]" />RFQ, quotation &amp; commercial management
        </p>
        <h1 id="hero-title" className="text-[clamp(40px,4.6vw,72px)] leading-[1.02] font-bold tracking-[-.045em]"><span className="block xl:inline">Smart Procurement.</span>{' '}<span className="block bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent xl:inline">Higher Profitability.</span></h1>
        <p className="mx-auto mt-6 max-w-[40ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] tracking-[-.012em] text-ink-muted">An end-to-end RFQ, quotation and commercial management platform for trading, distribution and industrial supply.</p>
        <div className="mt-10 flex justify-center xl:mt-[2.6vw]">
          <LiquidButton className="min-w-[230px]" onClick={(event) => openPanel({ kind: 'demo' }, event.currentTarget)}>
            Request a Demo <Icon name="arrow" className="size-5" />
          </LiquidButton>
        </div>
      </section>

      <section aria-label="Explore your demo options" className="relative mt-16 flex grow flex-col items-center px-6 pb-[300px] sm:mt-20 sm:px-8 sm:pb-[340px] xl:mt-[3vw] xl:min-h-[30vw] xl:px-0 xl:pb-0">
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[260px] sm:h-[300px] xl:top-0 xl:h-auto"><WireGlobe /></div>
        <ul className="relative z-10 grid w-full max-w-[430px] gap-4 sm:max-w-[760px] sm:grid-cols-2 sm:gap-5 xl:absolute xl:inset-0 xl:block xl:max-w-none" style={depth(-10, -7)}>
          {features.map((feature, index) => (
            <li key={feature.title} className={`xl:absolute ${feature.position} ${index === 4 ? 'sm:col-span-2 sm:w-[calc(50%-10px)] sm:justify-self-center xl:w-[20%]' : ''}`}>
              <button type="button" onClick={(event) => openPanel({ kind: 'detail', item: feature }, event.currentTarget)} className={`group flex min-h-[72px] w-full items-center gap-3.5 rounded-[22px] py-3 pr-4 pl-3 text-left hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_24px_50px_-18px_#6333be55] motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 ${glass} ${press}`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-[14px] border border-white/80 bg-[linear-gradient(145deg,#fdf8ff,#e6d6fd_70%,#d6cafc)] text-[#6d28d9] shadow-[inset_0_1px_2px_#fff,0_4px_12px_-4px_#7045bc40] transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]">
                  <Icon name={feature.icon} className="size-[22px]" />
                </span>
                <span className="min-w-0"><strong className="block text-[15px] leading-tight font-semibold tracking-[-.02em]">{feature.title}</strong><span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">{feature.description}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <dialog ref={dialogRef} aria-labelledby="panel-title" onClose={() => { triggerRef.current?.focus() }} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close() }} className={`fixed inset-0 m-auto max-h-[calc(100svh-32px)] w-[calc(100%-32px)] max-w-[480px] overflow-y-auto rounded-[30px] p-0 text-ink opacity-0 transition-[opacity,translate,scale,display,overlay] [transition-behavior:allow-discrete] duration-[360ms] ease-glide open:opacity-100 starting:open:opacity-0 motion-safe:translate-y-3 motion-safe:scale-[.965] motion-safe:open:translate-y-0 motion-safe:open:scale-100 motion-safe:starting:open:translate-y-3 motion-safe:starting:open:scale-[.965] backdrop:bg-[#21113655] backdrop:opacity-0 backdrop:backdrop-blur-sm backdrop:transition-[opacity,display,overlay] backdrop:[transition-behavior:allow-discrete] backdrop:duration-[360ms] backdrop:ease-glide open:backdrop:opacity-100 starting:open:backdrop:opacity-0 ${frostedMenu}`}>
        {panel && <div className="relative p-6 sm:p-8">
          <button type="button" aria-label="Close dialog" onClick={() => dialogRef.current?.close()} className={`absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-white bg-[#eee3ff] text-purple-strong hover:bg-[#e6d6ff] ${press}`}><Icon name="close" className="size-5" /></button>
          <h2 ref={titleRef} tabIndex={-1} id="panel-title" className="mt-2 pr-10 text-2xl leading-tight font-bold tracking-[-.03em]">{panel.kind === 'detail' ? panel.item.title : panel.kind === 'login' ? 'Login' : preview ? 'Your demo focus' : 'Request a Demo'}</h2>
          {panel.kind === 'detail' && <><p className="mt-3 text-ink-muted">{panel.item.detail}</p><button type="button" className={`${purpleButton} mt-6 px-5`} onClick={() => { setFocusArea(features.some(({ title }) => title === panel.item.title) ? panel.item.title : ''); setPanel({ kind: 'demo' }) }}>Request a Demo <Icon name="arrow" className="size-5" /></button></>}
          {panel.kind === 'login' && <p className="mt-3 text-ink-muted">Login isn’t connected in this preview. Use your organization’s RFQ360 Pro workspace to sign in.</p>}
          {panel.kind === 'demo' && (preview ? <><p className="mt-3 text-ink-muted">Selected: <strong className="text-ink">{focusArea}</strong>. This is a preview only; no request was sent.</p><button type="button" className="mt-4 min-h-11 rounded-full px-3 font-semibold text-purple-strong hover:bg-[#eee3ff]" onClick={() => setPreview(false)}>Change selection</button></> :
            <form onSubmit={previewDemo} className="mt-4 space-y-4">
              <p className="text-ink-muted">Choose what you’d like to cover. This preview won’t send a request.</p>
              <label className="block text-sm font-semibold">Demo focus<select required value={focusArea} onChange={(event) => setFocusArea(event.target.value)} className="mt-2 block min-h-11 w-full rounded-xl border border-[#a890d1] bg-white px-3 py-2 text-base font-normal text-ink"><option value="">Choose an option</option>{features.map(({ title }) => <option key={title}>{title}</option>)}</select></label>
              <button type="submit" className={`${purpleButton} px-5`}>Preview request <Icon name="arrow" className="size-5" /></button>
            </form>)}
        </div>}
      </dialog>
    </main>
  )
}
