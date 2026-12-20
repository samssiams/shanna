import { useState } from 'react'
import { Link } from 'react-router'
import { memories, person, sender } from '../data/siteData'
import './Home.css'

const PhotoPlaceholder = ({ label, className = '' }) => (
  <div className={`photo-placeholder ${className}`} role="img" aria-label={label}>
    <span className="photo-placeholder__icon" aria-hidden="true">＋</span>
    <span>{label}</span>
  </div>
)

const Home = () => {
  const [surpriseOpen, setSurpriseOpen] = useState(false)

  return (
    <main className="birthday-home">
      <section className="birthday-stage" aria-labelledby="birthday-title">
        <div className="stage-confetti" aria-hidden="true">
          <span>✿</span><span>✦</span><span>♡</span><span>✳</span><span>✧</span><span>♡</span>
        </div>
        <span className="stage-postmark" aria-hidden="true">SPECIAL<br />DELIVERY <b>♡</b></span>
        <span className="stage-side-note" aria-hidden="true">another trip<br />around the sun!</span>

        <article className="birthday-card">
          <span className="birthday-card__tape" aria-hidden="true"></span>
          <p className="birthday-card__eyebrow"><span>✳</span> To my favorite person <span>✳</span></p>
          <h1 id="birthday-title">Happiest birthday,<br /><em>Shanna!</em><span className="title-heart" aria-hidden="true">♡</span></h1>
          <p className="birthday-card__message">I hope today becomes your favorite day, wrapped in the coziest hug, with a wish or two coming true.</p>
          <div className="birthday-card__date"><span aria-hidden="true">☼</span><strong>{person.birthday}</strong></div>
          <div className="birthday-card__actions">
            <Link className="keepsake-button keepsake-button--pink" to="/love-letter"><span aria-hidden="true">💌</span> A little note from {sender.name}</Link>
            <Link className="keepsake-button keepsake-button--lilac" to="/scrapbook"><span aria-hidden="true">✿</span> Peek at your scrapbook <span aria-hidden="true">↗</span></Link>
          </div>
          <button
            type="button"
            className={`wish-button${surpriseOpen ? ' is-open' : ''}`}
            aria-expanded={surpriseOpen}
            aria-controls="birthday-surprise"
            onClick={() => setSurpriseOpen((open) => !open)}
          >
            <span aria-hidden="true">{surpriseOpen ? '♡' : '✦'}</span>{surpriseOpen ? 'Fold the little wish' : 'Tap for one more wish'}
          </button>
          <div id="birthday-surprise" className={`birthday-surprise${surpriseOpen ? ' is-open' : ''}`} aria-live="polite">
            <p>May this year bring you a hundred little reasons to smile and all the love and laughter your heart can hold. ♡</p>
          </div>
        </article>

        <figure className="birthday-polaroid">
          <PhotoPlaceholder className="birthday-polaroid__photo" label={`Add ${person.name}’s photo here`} />
          <figcaption>the birthday girl ✿</figcaption>
          <span className="polaroid-sticker" aria-hidden="true">cutie!</span>
        </figure>
        <Link className="floating-scrapbook" to="/scrapbook" aria-label="Open Shanna’s scrapbook">
          <span className="floating-scrapbook__flower" aria-hidden="true">✿</span>
          <span>our little<br />memory book</span>
          <span className="floating-scrapbook__arrow" aria-hidden="true">↗</span>
        </Link>
        <span className="stage-signoff">made with love, from all of us</span>
      </section>

      <section className="keepsake-section" aria-labelledby="keepsake-title">
        <div className="keepsake-heading">
          <span className="keepsake-heading__doodle" aria-hidden="true">♡</span>
          <p>A few things I want to keep forever</p>
          <h2 id="keepsake-title">Little moments,<br /><em>big feelings.</em></h2>
          <span className="keepsake-heading__note">a tiny peek inside ✧</span>
        </div>
        <div className="keepsake-scatter">
          {memories.slice(0, 3).map((memory, index) => (
            <article className={`keepsake-card keepsake-card--${index + 1}`} key={memory.title}>
              <span className="keepsake-card__tape" aria-hidden="true"></span>
              {memory.image ? (
                <img className="keepsake-card__photo" src={memory.image} alt={memory.imageAlt} style={{ objectFit: memory.imageFit }} />
              ) : (
                <PhotoPlaceholder className="keepsake-card__photo" label={`Add a photo for “${memory.title}”`} />
              )}
              <div className="keepsake-card__copy">
                <span>{memory.date}</span>
                <h3>{memory.title}</h3>
                <p>{memory.caption}</p>
              </div>
              <span className="keepsake-card__heart" aria-hidden="true">♡</span>
            </article>
          ))}
        </div>
        <Link className="full-scrapbook-link" to="/scrapbook">There’s more in the scrapbook <span aria-hidden="true">↗</span></Link>
      </section>

      <footer className="birthday-footer"><span aria-hidden="true">✿</span> Just for Shanna <span aria-hidden="true">♡</span></footer>
    </main>
  )
}

export default Home
