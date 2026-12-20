import { useState } from 'react'
import '../Opening.css'

const NAME = 'SHANNA'

const OpeningAnimation = ({ animateOut }) => {
  const [ready, setReady] = useState(false)

  return (
    <main className={`birthday-intro${animateOut ? ' birthday-intro--out' : ''}`} aria-label="Birthday surprise loading">
      <div className="birthday-intro__sparkles" aria-hidden="true"><span>✦</span><span>♡</span><span>✧</span><span>✿</span></div>
      <div className="birthday-intro__scene">
        <p className="birthday-intro__kicker">A very special day for</p>
        <div className="birthday-intro__name" aria-label={NAME}>
          {NAME.split('').map((letter, index) => <span key={`${letter}-${index}`} style={{ '--letter': index }}>{letter}</span>)}
        </div>
        <span className="birthday-intro__traveler" aria-hidden="true">✦</span>
        <p className="birthday-intro__message">{ready ? 'Your birthday surprise is ready!' : 'Sprinkling a little extra magic…'}</p>
        <div className="birthday-intro__progress" role="progressbar" aria-label="Preparing the birthday surprise" aria-valuemin="0" aria-valuemax="100" aria-valuenow={ready ? 100 : undefined}>
          <span onAnimationEnd={() => setReady(true)}></span>
        </div>
        <div className="birthday-intro__dots" aria-hidden="true"><i></i><i></i><i></i></div>
      </div>
      <small className="birthday-intro__footer">made with love, just for you ♡</small>
    </main>
  )
}

export default OpeningAnimation
