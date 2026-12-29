import { ThinkingOrb, type OrbSize, type OrbState } from 'thinking-orbs';

/** Decorative, so hidden from assistive tech. */
export function Orb({ state, size }: { state: OrbState; size: OrbSize }) {
  return <ThinkingOrb state={state} size={size} theme="dark" aria-hidden="true" />;
}
