import type { BotAvatarProps } from 'bot-avatars';
import { lazy, Suspense } from 'react';

const SIZE = 92;

const Placeholder = () => <div style={{ width: SIZE, height: SIZE }} />;

// If the chunk fails to load, the reserved space stays and the page carries on.
const BotAvatar = lazy(() =>
  import('bot-avatars').then(
    (m) => ({ default: (props: BotAvatarProps) => <m.BotAvatar {...props} /> }),
    () => ({ default: (_: BotAvatarProps) => <Placeholder /> }),
  ),
);

type BotProps = Pick<BotAvatarProps, 'type' | 'state' | 'glasses'> & { label: string };

export function Bot({ label, ...props }: BotProps) {
  return (
    <Suspense fallback={<Placeholder />}>
      <BotAvatar {...props} shading="plastic" theme="dark" size={SIZE} aria-label={label} />
    </Suspense>
  );
}
