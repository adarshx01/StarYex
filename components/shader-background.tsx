'use client'

import { useEffect, useRef } from 'react'

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let time = 0
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      color: string
    }> = []

    // Create particles
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 100 + 50,
        color: [
          'rgba(0, 81, 255, 0.05)',
          'rgba(0, 217, 127, 0.05)',
          'rgba(77, 157, 255, 0.05)',
        ][i % 3],
      })
    }

    const animate = () => {
      time += 0.01

      // Clear with gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      
      // Light mode gradients
      const isDark = document.documentElement.classList.contains('dark')
      if (!isDark) {
        gradient.addColorStop(0, '#fafbfc')
        gradient.addColorStop(0.3, '#e8ecff')
        gradient.addColorStop(0.6, '#f5f7fb')
        gradient.addColorStop(1, '#fafbfc')
      } else {
        gradient.addColorStop(0, '#0a0f1f')
        gradient.addColorStop(0.3, '#1e3a8a')
        gradient.addColorStop(0.6, '#1a2540')
        gradient.addColorStop(1, '#0a0f1f')
      }

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Bounce off walls
        if (particle.x - particle.radius < 0 || particle.x + particle.radius > canvas.width)
          particle.vx *= -1
        if (particle.y - particle.radius < 0 || particle.y + particle.radius > canvas.height)
          particle.vy *= -1

        // Keep in bounds
        particle.x = Math.max(particle.radius, Math.min(canvas.width - particle.radius, particle.x))
        particle.y = Math.max(particle.radius, Math.min(canvas.height - particle.radius, particle.y))

        // Draw particle with glow
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()

        // Draw connecting lines
        particles.forEach((other, otherIndex) => {
          if (otherIndex <= index) return

          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 400) {
            ctx.strokeStyle = `rgba(0, 81, 255, ${0.1 * (1 - distance / 400)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })
      })

      // Add noise effect
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 5
        data[i] += noise
        data[i + 1] += noise
        data[i + 2] += noise
      }

      ctx.putImageData(imageData, 0, 0)

      requestAnimationFrame(animate)
    }

    animate()

    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ width: '100%', height: '100%', zIndex: 0, position: 'fixed', top: 0, left: 0 }}
    />
  )
}
