import { useState } from 'react'
import { Link } from 'react-router'
import UiIcon from '../components/UiIcon'
import { loveNotes, person, sender } from '../data/siteData'

const LoveLetter = () => {
  const [openEnvelope, setOpenEnvelope] = useState(false)
  const [noteIndex, setNoteIndex] = useState(0)

  const showNextNote = () => setNoteIndex((index) => (index + 1) % loveNotes.length)

  return (
    <main className={`love-note-page${openEnvelope ? ' is-open' : ''}`}>
      <Link className="love-note-back" to="/">
        <UiIcon name="arrowLeft" size={15} /> Back to your birthday card
      </Link>

      <div className="love-note-sparkles" aria-hidden="true"><span><UiIcon name="heart" size={21} /></span><span><UiIcon name="sparkle" size={22} /></span><span><UiIcon name="flower" size={20} /></span><span><UiIcon name="sparkle" size={16} /></span><span><UiIcon name="heart" size={17} /></span></div>

      <section className="love-note-content" aria-label={`A little note from ${sender.name}`}>
        <p className="love-note-kicker"><UiIcon name="flower" size={14} /> A little note from {sender.name} <UiIcon name="flower" size={14} /></p>
        <div className="love-note-scene">
          <article className="love-note-letter" aria-live="polite">
            <span className="love-note-letter__top">A tiny reminder for you</span>
            <p key={noteIndex}>{loveNotes[noteIndex]}</p>
            <span className="love-note-letter__sign">With love, <UiIcon name="heart" size={13} /></span>
            <div className="love-note-letter__actions">
              <button type="button" className="love-note-another" onClick={showNextNote}>Another little note <UiIcon name="arrowUpRight" size={13} /></button>
              <button type="button" className="love-note-close" onClick={() => setOpenEnvelope(false)}>Tuck it back <UiIcon name="arrowDownRight" size={13} /></button>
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
              {openEnvelope ? <UiIcon name="heart" size={24} /> : <span aria-hidden="true">Open</span>}
            </button>
          </div>
        </div>
        <p className="love-note-hint">{openEnvelope ? <>Keep the note, or pick another one <UiIcon name="heart" size={13} /></> : 'Tap the little heart to open your note'}</p>
      </section>
    </main>
  )
}

export default LoveLetter
