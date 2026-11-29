import { useEffect, useRef, useState } from 'react'

const TRACK_SRC = '/audio/magic-shop.mp3'

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="5.2" y="4" width="3.4" height="12" rx="1.2" fill="currentColor" />
      <rect x="11.4" y="4" width="3.4" height="12" rx="1.2" fill="currentColor" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6.4 4.3c0-.8.9-1.3 1.6-.9l9 5.7c.7.4.7 1.4 0 1.8l-9 5.7c-.7.4-1.6-.1-1.6-.9V4.3Z" fill="currentColor" />
    </svg>
  )
}

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [hint, setHint] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    audio.volume = 0.45
    audio.loop = true

    let unlocked = false
    const options = { capture: true, passive: true }
    const gestures = ['pointerdown', 'keydown', 'touchstart', 'click', 'wheel', 'scroll']

    const detach = () => {
      gestures.forEach((event) => window.removeEventListener(event, onGesture, options))
    }

    const unlock = () => {
      if (unlocked) return
      unlocked = true
      detach()
      setHint(false)
    }

    const onGesture = (event) => {
      if (event?.target?.closest?.('.music-player')) return
      audio
        .play()
        .then(() => {
          setPlaying(true)
          unlock()
        })
        .catch(() => {
          unlocked = false
        })
    }

    audio
      .play()
      .then(() => {
        setPlaying(true)
        unlock()
      })
      .catch(() => {
        gestures.forEach((event) => window.addEventListener(event, onGesture, options))
      })

    return detach
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
    setHint(false)
  }

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={TRACK_SRC}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {hint && (
        <span className="ms-music__hint">
          <span>✦</span> Toca la pantalla para la música
        </span>
      )}

      <button
        className={`ms-music ${playing ? 'ms-music--playing' : ''}`}
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pausar Magic Shop' : 'Reproducir Magic Shop'}
      >
        <span className="ms-music__disc" aria-hidden="true">
          <span className="ms-music__icon">{playing ? <PauseIcon /> : <PlayIcon />}</span>
          <span className="ms-music__bars">
            <span />
            <span />
            <span />
            <span />
          </span>
        </span>
        <span className="ms-music__meta">
          <small>{playing ? 'Now playing' : 'Magic Shop'}</small>
          <strong>{playing ? 'Magic Shop · BTS' : 'Activar música'}</strong>
        </span>
      </button>
    </div>
  )
}
