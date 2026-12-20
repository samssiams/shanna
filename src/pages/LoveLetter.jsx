import { useState } from 'react'
import { Link } from 'react-router'
import { loveNotes, person, sender } from '../data/siteData'

const LoveLetter = () => {
  const [openEnvelope, setOpenEnvelope] = useState(false)
  const [noteIndex, setNoteIndex] = useState(0)

  const showNextNote = () => setNoteIndex((index) => (index + 1) % loveNotes.length)

  return (
    <main className={`love-note-page${openEnvelope ? ' is-open' : ''}`}>
      <Link className="love-note-back" to="/">
        <span aria-hidden="true">←</span> Back to your birthday card
      </Link>

      <div className="love-note-sparkles" aria-hidden="true"><span>♡</span><span>✦</span><span>✿</span><span>✧</span><span>♡</span></div>

      <section className="love-note-content" aria-label={`A little note from ${sender.name}`}>
        <p className="love-note-kicker">A little note from {sender.name}</p>
        <div className="love-note-scene">
          <article className="love-note-letter" aria-live="polite">
            <span className="love-note-letter__top">A tiny reminder for you</span>
            <p key={noteIndex}>{loveNotes[noteIndex]}</p>
            <span className="love-note-letter__sign">With love, ♡</span>
            <div className="love-note-letter__actions">
              <button type="button" className="love-note-another" onClick={showNextNote}>Another little note <span aria-hidden="true">↗</span></button>
              <button type="button" className="love-note-close" onClick={() => setOpenEnvelope(false)}>Tuck it back <span aria-hidden="true">↘</span></button>
            </div>
            <span className="love-note-count">{noteIndex + 1} of {loveNotes.length}</span>
          </article>

          <div className="love-envelope" aria-label={`Envelope for ${person.name}`}>
            <div className="love-envelope__inside"><span>something sweet</span><strong>just for you</strong></div>
            <div className="love-envelope__left" aria-hidden="true"></div>
            <div className="love-envelope__right" aria-hidden="true"></div>
            <div className="love-envelope__pocket" aria-hidden="true"></div>
            <div className="love-envelope__flap" aria-hidden="true"></div>
            <button
              type="button"
              className="love-envelope__seal"
              onClick={() => setOpenEnvelope((open) => !open)}
              aria-expanded={openEnvelope}
              aria-label={openEnvelope ? 'Close the envelope' : `Open the letter for ${person.name}`}
            >
              <span aria-hidden="true">{openEnvelope ? '♡' : 'Open'}</span>
            </button>
          </div>
        </div>
        <p className="love-note-hint">{openEnvelope ? 'Keep the note, or pick another one ♡' : 'Tap the little heart to open your note'}</p>
      </section>
    </main>
  )
}

export default LoveLetter
