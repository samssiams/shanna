import UiIcon from './UiIcon'
import '../Opening.css'

const NAME = 'SHANNA'

const OpeningAnimation = ({ animateOut, started }) => (
    <main className={`birthday-intro${started ? ' is-loading' : ''}${animateOut ? ' birthday-intro--out' : ''}`} aria-label={started ? 'Birthday surprise loading' : 'Birthday surprise ready to start'}>
      <div className="birthday-intro__sparkles" aria-hidden="true"><span><UiIcon name="sparkle" size={25} /></span><span><UiIcon name="heart" size={20} /></span><span><UiIcon name="sparkle" size={17} /></span><span><UiIcon name="flower" size={25} /></span></div>
      <div className="birthday-intro__scene">
        <p className="birthday-intro__kicker">A very special day for</p>
        <div className="birthday-intro__name" aria-label={NAME}>
          {NAME.split('').map((letter, index) => <span key={`${letter}-${index}`} style={{ '--letter': index }}>{letter}</span>)}
        </div>
        {started && <span className="birthday-intro__traveler" aria-hidden="true"><UiIcon name="sparkle" size={36} /></span>}
        <p className="birthday-intro__message">{started ? 'Sprinkling a little extra magic…' : 'Press play to start your birthday surprise'}</p>
        {started && <div className="birthday-intro__progress" aria-hidden="true"><span></span></div>}
        {started && <div className="birthday-intro__dots" aria-hidden="true"><i></i><i></i><i></i></div>}
      </div>
      <small className="birthday-intro__footer">made with love, just for you <UiIcon name="heart" size={13} /></small>
    </main>
)

export default OpeningAnimation
