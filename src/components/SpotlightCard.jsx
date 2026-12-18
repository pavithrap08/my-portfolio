import { useRef } from 'react'

export default function SpotlightCard({
  as: Tag = 'div',
  className = '',
  children,
  tilt = false,
  ...rest
}) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -8
      const ry = ((x / rect.width) - 0.5) * 8
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    }
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    if (tilt) {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
  }

  return (
    <Tag
      ref={ref}
      className={`card spotlight-card ${tilt ? 'tilt-card' : ''} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
