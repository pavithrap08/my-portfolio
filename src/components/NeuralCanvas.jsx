import { useEffect, useRef } from 'react'

export default function NeuralCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId
    let width = 0
    let height = 0
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const count = width < 720 ? 28 : 54
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.6 + (i % 3) * 0.7,
      purple: i % 2 === 0,
    }))

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    const draw = () => {
      const isLight = document.documentElement.dataset.theme === 'light'
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]
        n.x += n.vx
        n.y += n.vy

        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1

        // Subtle attraction toward cursor
        const dxm = mouse.x - n.x
        const dym = mouse.y - n.y
        const dm = Math.hypot(dxm, dym)
        if (dm < 170 && dm > 1) {
          n.x += (dxm / dm) * 0.25
          n.y += (dym / dm) * 0.25
        }
      }

      // Synaptic links
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isLight ? 0.22 : 0.26)
            ctx.strokeStyle = a.purple
              ? `rgba(125, 211, 252, ${alpha})`
              : `rgba(14, 165, 233, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Cursor synapses
        const dm = Math.hypot(mouse.x - a.x, mouse.y - a.y)
        if (dm < 175) {
          const alpha = (1 - dm / 175) * (isLight ? 0.45 : 0.55)
          ctx.strokeStyle = isLight
            ? `rgba(2, 132, 199, ${alpha})`
            : `rgba(56, 189, 248, ${alpha})`
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }

      // Nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]
        ctx.fillStyle = n.purple
          ? isLight
            ? 'rgba(14, 165, 233, 0.7)'
            : 'rgba(125, 211, 252, 0.85)'
          : isLight
            ? 'rgba(2, 132, 199, 0.7)'
            : 'rgba(56, 189, 248, 0.88)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />
}
