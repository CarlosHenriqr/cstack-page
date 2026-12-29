import { lazy, Suspense, type CSSProperties, type ReactNode } from 'react';

interface WaveProps {
  children: ReactNode;
  revealedContent: ReactNode;
  overlay: ReactNode;
  revealed: boolean;
  className?: string;
}

const LAYER: CSSProperties = { gridArea: '1 / 1', minWidth: 0 };

/** Same box as DistortionWave with a plain cut between the screens: shown while
    the effect loads, and for good if it cannot. */
function PlainSwap({ children, revealedContent, overlay, revealed, className }: WaveProps) {
  const layer = (visible: boolean): CSSProperties =>
    visible ? LAYER : { ...LAYER, visibility: 'hidden' };
  return (
    <div className={className} style={{ display: 'grid' }}>
      <div style={layer(!revealed)}>{children}</div>
      <div style={layer(revealed)}>{revealedContent}</div>
      <div style={{ ...LAYER, position: 'relative' }}>{overlay}</div>
    </div>
  );
}

const DistortionWave = lazy(() =>
  import('distortion-waves').then(
    (m) => ({
      default: (props: WaveProps) => <m.DistortionWave {...props} type="vertical" palette="mono" />,
    }),
    () => ({ default: PlainSwap }),
  ),
);

export function Wave(props: WaveProps) {
  return (
    <Suspense fallback={<PlainSwap {...props} />}>
      <DistortionWave {...props} />
    </Suspense>
  );
}
