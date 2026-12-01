'use client'

import { useEffect, useRef, useState } from 'react'

export function HeroBackgroundVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pauseForReducedMotion = () => {
      if (motion.matches) {
        video.pause()
        setShowVideo(false)
      } else {
        void video.play().catch(() => {})
      }
    }
    if (!motion.matches) void video.play().catch(() => {})
    motion.addEventListener('change', pauseForReducedMotion)
    return () => motion.removeEventListener('change', pauseForReducedMotion)
  }, [])

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${showVideo ? 'opacity-100' : 'opacity-0'}`}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setShowVideo(true)}
      onError={() => setShowVideo(false)}
    />
  )
}
