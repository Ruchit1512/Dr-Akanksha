'use client'

import { Play } from 'lucide-react'
import { useRef, useState } from 'react'

export function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showControls, setShowControls] = useState(false)
  const [playbackError, setPlaybackError] = useState(false)

  async function playVideo() {
    const video = videoRef.current
    if (!video) return

    setPlaybackError(false)
    try {
      await video.play()
      setShowControls(true)
      video.focus()
    } catch {
      setPlaybackError(true)
    }
  }

  return (
    <div className="relative aspect-[6/5] overflow-hidden rounded-panel bg-forest">
      <video
        ref={videoRef}
        tabIndex={showControls ? 0 : -1}
        aria-label="Counselling video"
        className="h-full w-full object-cover focus-visible:-outline-offset-4 focus-visible:outline-surface"
        src="/videos/hero-background.mp4"
        poster="/images/hero-counselling-room.webp"
        controls={showControls}
        playsInline
        preload="none"
      />
      {!showControls && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <button
            type="button"
            onClick={playVideo}
            aria-label="Play counselling video"
            className="pointer-events-auto grid size-16 place-items-center rounded-full bg-forest text-surface shadow-lg hover:bg-ink focus-visible:outline-surface motion-safe:transition-colors"
          >
            <Play size={25} aria-hidden="true" />
          </button>
        </div>
      )}
      {playbackError && (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-forest px-4 py-2 text-center text-sm text-surface">
          The video couldn’t start. Please try again.
        </p>
      )}
    </div>
  )
}
