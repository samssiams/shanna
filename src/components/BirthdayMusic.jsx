import { useEffect, useRef, useState } from 'react'
import './BirthdayMusic.css'

const BirthdayMusic = ({ showControl }) => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    let mounted = true
    audio.volume = 0.65
    const playRequest = audio.play()

    if (playRequest) {
      playRequest
        .then(() => {
          if (mounted) setIsPlaying(true)
        })
        .catch(() => {
          if (mounted) setNeedsTap(true)
        })
    }

    return () => {
      mounted = false
      audio.pause()
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
      setNeedsTap(false)
    } catch {
      setNeedsTap(true)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/music_hbd.mpeg" preload="auto" loop />
      {(showControl || needsTap) && (
        <div className={`birthday-music${showControl ? ' birthday-music--intro' : ''}`}>
          <button type="button" onClick={toggleMusic} aria-pressed={isPlaying} aria-label={isPlaying ? 'Pause the birthday song' : 'Play the birthday song'}>
            <span className={`birthday-music__record${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true">♫</span>
            <span>{isPlaying ? 'Our song is playing' : 'Tap to play our song'}</span>
            <span className="birthday-music__toggle" aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
          </button>
        </div>
      )}
    </>
  )
}

export default BirthdayMusic
