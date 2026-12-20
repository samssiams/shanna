import UiIcon from './UiIcon'
import '../Opening.css'

const NAME = 'SHANNA'

const OpeningAnimation = ({ animateOut, started, elapsedMs, onSeek }) => (
    <main className={`birthday-intro${started ? ' is-loading' : ''}${animateOut ? ' birthday-intro--out' : ''}`} aria-label={started ? 'Birthday surprise loading' : 'Birthday surprise ready to start'}>
      <div className="birthday-intro__sparkles" aria-hidden="true"><span><UiIcon name="sparkle" size={25} /></span><span><UiIcon name="heart" size={20} /></span><span><UiIcon name="sparkle" size={17} /></span><span><UiIcon name="flower" size={25} /></span></div>
      <div className="birthday-intro__scene">
        <p className="birthday-intro__kicker">A very special day for</p>
        <div className="birthday-intro__name" aria-label={NAME}>
          {NAME.split('').map((letter, index) => <span key={`${letter}-${index}`} style={{ '--letter': index }}>{letter}</span>)}
        </div>
        <p className="birthday-intro__message">{started ? 'Sprinkling a little extra magic…' : 'Press play to start your birthday surprise'}</p>
        {started && <input
          className="birthday-intro__progress"
          type="range"
          min="0"
          max="10000"
          step="10"
          value={elapsedMs}
          onChange={(event) => onSeek(event.target.value)}
          style={{ '--progress': `${(elapsedMs / 10000) * 100}%` }}
          aria-label="Birthday loading progress. Drag to seek or restart the intro"
          aria-valuetext={`${Math.floor(elapsedMs / 1000)} of 10 seconds`}
        />}
        {started && <div className="birthday-intro__dots" aria-hidden="true"><i></i><i></i><i></i></div>}
      </div>
    </main>
)

export default OpeningAnimation
