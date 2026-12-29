import { useState } from 'react';
import { english, portuguese, type Session } from '../data/sessions';
import { Orb } from './effects/Orb';
import { Wave } from './effects/Wave';

function Screen({ session }: { session: Session }) {
  return (
    <div className="screen" lang={session.lang}>
      <div className="ask"><span className="mute">&gt;</span><span>{session.question}</span></div>
      <div className="route">cstack-mode → why</div>
      <div>{session.intro}</div>
      <ul className="steps">
        {session.steps.map(({ verb, target }) => (
          <li key={target}><span>{verb}</span><span>{target}</span></li>
        ))}
      </ul>
      <div>{session.finding}</div>
      <div>
        <div className="mute">{session.evidenceLabel}</div>
        <ul className="proof">
          {session.evidence.map(({ source, note }) => (
            <li key={source}><span className="route">{source}</span><span>{note}</span></li>
          ))}
        </ul>
      </div>
      <div>{session.unchecked}</div>
    </div>
  );
}

export function Terminal() {
  const [inPortuguese, setInPortuguese] = useState(false);
  return (
    <div className="term" role="group" aria-label="Example cstack session in a terminal">
      <div className="bar">
        <span className="live"><Orb state="searching" size={20} />~/orders-api</span>
        <span>Example session</span>
      </div>
      <Wave
        className="swap"
        revealed={inPortuguese}
        revealedContent={<Screen session={portuguese} />}
        overlay={
          <div className="controls">
            <span className="mute">&gt;</span>
            <button type="button" onClick={() => setInPortuguese(!inPortuguese)}>
              {inPortuguese ? 'Ask it in English' : 'Ask it in Portuguese'}
            </button>
          </div>
        }
      >
        <Screen session={english} />
      </Wave>
    </div>
  );
}
