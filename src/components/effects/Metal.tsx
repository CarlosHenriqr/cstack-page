import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import {
  BEND,
  MetalBadge,
  MetalFx,
  MetalText,
  isMetalFxSupported,
  pauseShared,
  resumeShared,
  useMetalBend,
  type MaskFn,
} from 'metal-fx';
import { useReducedMotion } from '../../lib/useReducedMotion';

const WORD_FONT = "600 1em/1.3 'Host Grotesk Variable', 'Helvetica Neue', Arial, sans-serif";
const BADGE_CORE = { r: 74, blur: 40, a: 0.96, size: 62 };

/**
 * MetalText and MetalBadge have no `paused` prop, so reduced motion stops the
 * renderer they share. Call once, in App.
 */
export function useMetalMotionPreference(): void {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!reduced) {
      resumeShared();
      return;
    }
    // Leaves time for the first frame, so the metal is still, not missing.
    const timer = setTimeout(pauseShared, 160);
    return () => clearTimeout(timer);
  }, [reduced]);
}

// MetalFx falls back to its plain child without WebGL2. MetalText and MetalBadge
// do not do so cleanly (stray glyph rims, clipped label), hence the checks below.
export function MetalWord({ children }: { children: string }) {
  if (!isMetalFxSupported()) return children;
  return (
    <MetalText font={WORD_FONT} color="#edeef0" theme="dark">
      {children}
    </MetalText>
  );
}

export function VersionBadge({ children }: { children: string }) {
  if (!isMetalFxSupported()) return <span className="version-plain">{children}</span>;
  return (
    <MetalBadge theme="dark" scale={1.2} core={BADGE_CORE}>
      {children}
    </MetalBadge>
  );
}

export function MetalButton({ children }: { children: ReactNode }) {
  return (
    <MetalFx preset="chromatic" variant="button" theme="dark" ringCssPx={2} paused={useReducedMotion()}>
      {children}
    </MetalFx>
  );
}

export function MetalCircle({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useMetalBend(ref, () => (reduced ? { ...BEND, enabled: false } : BEND));
  return (
    <MetalFx ref={ref} preset="chromatic" variant="circle" theme="dark" paused={reduced}>
      {children}
    </MetalFx>
  );
}

const EDGE_HEIGHT = 3;
const FRAME_WIDTH = 2;
const SHEET_STYLE: CSSProperties = { display: 'grid', height: '100%', background: 'transparent' };

/** Adds one item's visible area to the path. `box` is in device px. */
type ItemShape = (ctx: CanvasRenderingContext2D, box: DOMRect, dpr: number, item: Element) => void;

const topEdge: ItemShape = (ctx, box, dpr) => ctx.rect(box.x, box.y, box.width, EDGE_HEIGHT * dpr);

const frame: ItemShape = (ctx, box, dpr, item) => {
  const line = FRAME_WIDTH * dpr;
  const radius = parseFloat(getComputedStyle(item).borderTopLeftRadius) * dpr;
  ctx.roundRect(box.x, box.y, box.width, box.height, radius);
  ctx.roundRect(box.x + line, box.y + line, box.width - 2 * line, box.height - 2 * line, radius - line);
};

interface MetalSheetProps {
  list: RefObject<HTMLElement | null>;
  shape: ItemShape;
  className: string;
}

/**
 * One sheet of metal over a list, seen only through a shape on each item, so a
 * reflection leaving one item carries on in the next. Goes next to the list,
 * inside a positioned parent of the same size.
 */
function MetalSheet({ list, shape, className }: MetalSheetProps) {
  const sheet = useRef<HTMLDivElement>(null);
  const mask = useCallback<MaskFn>(
    (ctx, _width, _height, dpr) => {
      if (!list.current || !sheet.current) return;
      const origin = sheet.current.getBoundingClientRect();
      // One fill for all: the context keeps only what each fill covers.
      ctx.beginPath();
      for (const item of list.current.children) {
        const { left, top, width, height } = item.getBoundingClientRect();
        const box = new DOMRect((left - origin.left) * dpr, (top - origin.top) * dpr, width * dpr, height * dpr);
        shape(ctx, box, dpr, item);
      }
      ctx.fill('evenodd');
    },
    [list, shape],
  );
  return (
    <div className={`metal-sheet ${className}`} aria-hidden="true" ref={sheet}>
      <MetalFx
        preset="chromatic"
        theme="dark"
        mask={mask}
        disableGlow
        shaderScale={1}
        borderRadius={0}
        paused={useReducedMotion()}
        style={SHEET_STYLE}
      >
        <div />
      </MetalFx>
    </div>
  );
}

/** Metal on the top edge of each item. The CSS extends the sheet upwards to put
    the first row at its middle: near its border the metal is flat. */
export function MetalEdges({ list }: { list: RefObject<HTMLElement | null> }) {
  return <MetalSheet list={list} shape={topEdge} className="metal-edges" />;
}

/** Metal on the border of each item, following its border radius. */
export function MetalFrames({ list }: { list: RefObject<HTMLElement | null> }) {
  return <MetalSheet list={list} shape={frame} className="metal-frames" />;
}
