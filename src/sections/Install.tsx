import { useEffect, useState } from 'react';
import { BeamCards } from '../components/BeamCards';
import { CommandBlock, type CopyResult } from '../components/CommandBlock';
import { installHosts } from '../data/install';

const STATUS: Record<CopyResult, string> = {
  copied: 'Command copied.',
  selected: 'Command selected. Press Ctrl or Cmd and C to copy.',
};

export function Install() {
  const [last, setLast] = useState<{ id: string; result: CopyResult } | null>(null);

  useEffect(() => {
    if (!last) return;
    const timer = setTimeout(() => setLast(null), 2000);
    return () => clearTimeout(timer);
  }, [last]);

  return (
    <section className="band raised" id="install">
      <div className="wrap">
        <div className="head">
          <h2>Install</h2>
          <p>One repo serves both hosts, and each skill also works on its own.</p>
        </div>
        <BeamCards
          className="hosts"
          cards={installHosts.map(({ name, steps }) => ({
            id: name,
            content: (
              <>
                <h3>{name}</h3>
                <ol>
                  {steps.map(({ id, text, command, copyLabel }) => (
                    <li key={id}>
                      <span>{text}</span>
                      <CommandBlock
                        command={command}
                        copyLabel={copyLabel}
                        result={last?.id === id ? last.result : null}
                        onCopy={(result) => setLast({ id, result })}
                      />
                    </li>
                  ))}
                </ol>
              </>
            ),
          }))}
        />
        <p className="notice">Public release in preparation — the repo opens with the 1.0 verification.</p>
        <p role="status" className="sr-only">{last ? STATUS[last.result] : ''}</p>
      </div>
    </section>
  );
}
