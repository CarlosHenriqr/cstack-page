import type { BorderBeamProps } from 'border-beam';
import { lazy, Suspense, type ReactNode } from 'react';

const FILL = { height: '100%' };
const Plain = ({ children }: { children?: ReactNode }) => <div style={FILL}>{children}</div>;

// Same box with or without the beam, so nothing moves when the chunk arrives.
const BorderBeam = lazy(() =>
  import('border-beam').then(
    (m) => ({ default: (props: BorderBeamProps) => <m.BorderBeam {...props} /> }),
    () => ({ default: (props: BorderBeamProps) => <Plain>{props.children}</Plain> }),
  ),
);

interface BeamProps {
  active: boolean;
  /** Seconds per lap. */
  lap: number;
  radius: number;
  children: ReactNode;
}

export function Beam({ active, lap, radius, children }: BeamProps) {
  return (
    <Suspense fallback={<Plain>{children}</Plain>}>
      <BorderBeam colorVariant="ocean" staticColors active={active} duration={lap} borderRadius={radius} style={FILL}>
        {children}
      </BorderBeam>
    </Suspense>
  );
}
