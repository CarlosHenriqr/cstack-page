import { useRef } from 'react';

export type CopyResult = 'copied' | 'selected';

interface CommandBlockProps {
  command: string;
  copyLabel: string;
  /** Outcome of the last copy, while it is still being reported. */
  result: CopyResult | null;
  onCopy: (result: CopyResult) => void;
}

const BUTTON_TEXT: Record<CopyResult, string> = { copied: 'Copied', selected: 'Selected' };

export function CommandBlock({ command, copyLabel, result, onCopy }: CommandBlockProps) {
  const code = useRef<HTMLElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      onCopy('copied');
    } catch {
      // No clipboard access: select the command so Ctrl/Cmd+C works.
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
      onCopy('selected');
    }
  }

  return (
    <div className="cmd">
      <code ref={code}>{command}</code>
      <button type="button" aria-label={copyLabel} onClick={copy}>
        {result ? BUTTON_TEXT[result] : 'Copy'}
      </button>
    </div>
  );
}
