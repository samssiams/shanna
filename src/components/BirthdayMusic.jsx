import { useRef, useState } from 'react'
import UiIcon from './UiIcon'
import './BirthdayMusic.css'

const BirthdayMusic = ({ showControl, introStarted, onStart }) => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)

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
      <audio ref={audioRef} src="/music_hbd.mpeg" preload="auto" loop />
      {showControl && (
        <div className="birthday-music birthday-music--intro">
          <button type="button" onClick={toggleMusic} aria-pressed={isPlaying} aria-label={isPlaying ? 'Pause the birthday song' : 'Play the birthday song and start the intro'}>
            <span className={`birthday-music__record${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true"><UiIcon name="music" size={13} /></span>
            <span>{isPlaying ? 'Our song is playing' : needsTap ? 'Tap to try again' : 'Play the song and start'}</span>
            <span className="birthday-music__toggle" aria-hidden="true"><UiIcon name={isPlaying ? 'pause' : 'play'} size={11} /></span>
          </button>
        </div>
      )}
    </>
  )
}

export default BirthdayMusic
