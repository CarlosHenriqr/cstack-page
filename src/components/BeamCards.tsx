import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../lib/useReducedMotion';
import { Beam } from './effects/Beam';
import { MetalFrames } from './effects/Metal';

const LAP_SECONDS = 3.2;
const RADIUS = 20;

interface BeamCardsProps {
  className: string;
  cards: { id: string; content: ReactNode }[];
}

/** Cards framed by one sheet of metal. A single beam laps one card, then the next. */
export function BeamCards({ className, cards }: BeamCardsProps) {
  const list = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setTurn((t) => (t + 1) % cards.length), LAP_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [reduced, cards.length]);

  return (
    <div className="cards">
      <ul className={className} ref={list}>
        {cards.map(({ id, content }, index) => (
          <li key={id} style={{ borderRadius: RADIUS }}>
            <Beam active={!reduced && turn === index} lap={LAP_SECONDS} radius={RADIUS}>
              <div className="card" style={{ borderRadius: RADIUS }}>{content}</div>
            </Beam>
          </li>
        ))}
      </ul>
      <MetalFrames list={list} />
    </div>
  );
}
