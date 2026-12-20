import { useEffect, useRef, useState } from 'react'
import UiIcon from './UiIcon'
import './BirthdayMusic.css'

const BirthdayMusic = ({ showControl, introStarted, onStart, restartToken }) => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)

  useEffect(() => {
    if (!restartToken) return
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = 0
    if (audio.paused) {
      audio.play().then(() => {
        setIsPlaying(true)
        setNeedsTap(false)
      }).catch(() => setNeedsTap(true))
    }
  }, [restartToken])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      audio.volume = 0.65
      await audio.play()
      setIsPlaying(true)
      setNeedsTap(false)
      if (!introStarted) onStart()
    } catch {
      setNeedsTap(true)
    }
  }

  return (
    <>
      <audio ref={audioRef} preload="auto" loop>
        <source src="/music_hbd.mp3" type="audio/mpeg" />
      </audio>
      {showControl && (
        <div className="birthday-music birthday-music--intro">
          <button type="button" onClick={toggleMusic} aria-pressed={isPlaying} aria-label={isPlaying ? 'Pause the birthday song' : 'Play the birthday song and start the intro'}>
            <span className={`birthday-music__record${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true"><UiIcon name="music" size={13} /></span>
            <span>{isPlaying ? 'Enjoy your day' : needsTap ? 'Tap to try again' : 'Play the song and start'}</span>
            <span className="birthday-music__toggle" aria-hidden="true"><UiIcon name={isPlaying ? 'pause' : 'play'} size={11} /></span>
          </button>
        </div>
      )}
    </>
  )
}

export default BirthdayMusic
