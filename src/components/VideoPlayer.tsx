import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

/**
 * A plain native video that plays on its own, loops, and is shown whole.
 *
 * - The frame takes the footage's own shape, with nothing laid over it, and the picture is
 *   `object-contain`, so no part of the video is ever cropped, at any width.
 * - It starts muted, because browsers only autoplay muted video. React does not
 *   write the `muted` attribute into server-rendered HTML, so it is also set on
 *   the element once mounted, and playback is started from there.
 * - It pauses while scrolled out of view and resumes on return, unless the
 *   visitor paused it themselves.
 * - Sound can be switched on and off, and the motion can be paused (WCAG 2.2.2:
 *   anything that moves for longer than five seconds needs a way to stop it).
 */
export default function VideoPlayer({
  src,
  poster,
  label,
  className = '',
}: {
  src: string
  poster?: string
  /** What the video shows — read out by screen readers. */
  label: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(true)
  /**
   * The frame's shape is the footage's own, read from the file once its
   * metadata loads (16:9 until then, which is what every KONIN film is). The
   * box is therefore always exactly the size of the picture — no bars, and
   * nothing cut from the top, bottom or sides at any width.
   */
  const [ratio, setRatio] = useState('16 / 9')

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggleMute = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    // Asking for sound is asking to hear it — start playback if it was paused.
    if (!v.muted && v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    }
  }

  const togglePlay = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  /* Colours live in the two variants only — never both on one element. Stacking
     an "active" bg/text on top of a base bg-white/text-steel left the winner to
     stylesheet order, and the active button rendered white-on-white. */
  const base =
    'inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-semibold shadow-e1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500'
  const btn = `${base} border-steel-200 bg-white text-steel-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700`
  const btnActive = `${base} border-brand-600 bg-brand-600 text-white hover:border-brand-700 hover:bg-brand-700`

  return (
    <div className={`w-full bg-steel-50 ${className}`}>
      {/* The picture sits on a mat, inset from the card's edge, so the card's
          rounded corners never trim it, and nothing is laid over it — every
          caption and callout in the footage stays visible. */}
      <div className="p-2 pb-0 sm:p-2.5 sm:pb-0">
        <div
          className="relative w-full overflow-hidden rounded-md bg-ink-950 ring-1 ring-steel-200"
          style={{ aspectRatio: ratio }}
        >
          <video
            ref={ref}
            className="absolute inset-0 size-full object-contain"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onLoadedMetadata={(e) => {
              const { videoWidth: w, videoHeight: h } = e.currentTarget
              if (w && h) setRatio(`${w} / ${h}`)
            }}
          />
        </div>
      </div>

      {/* Controls sit in a strip under the frame rather than over it. */}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
        <span className="mono-label flex items-center gap-2 text-steel-500">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${paused ? 'bg-steel-300' : 'bg-brand-500 animate-pulse'}`}
          />
          {paused ? 'Paused' : 'Playing'}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? 'Play video' : 'Pause video'}
            className={btn}
          >
            {paused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
            <span aria-hidden="true">{paused ? 'Play' : 'Pause'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            aria-pressed={!muted}
            className={muted ? btn : btnActive}
          >
            {muted ? (
              <VolumeX className="size-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="size-3.5" aria-hidden="true" />
            )}
            <span aria-hidden="true">{muted ? 'Unmute' : 'Mute'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
