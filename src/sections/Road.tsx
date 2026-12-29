import { useRef } from 'react';
import { MetalEdges } from '../components/effects/Metal';
import { releaseMatrix } from '../data/matrix';

export function Road() {
  const loop = useRef<HTMLOListElement>(null);
  return (
    <section className="band" id="road">
      <div className="wrap">
        <div className="head">
          <h2>Road to 1.0</h2>
          <p>1.0 is a reliability promise. The number of skills does not count toward it.</p>
        </div>
        <div className="mech">
          <div className="say">
            <h3>Five steps, verified on both hosts</h3>
            <p>
              A public verification matrix backs the promise. This table shows what 1.0 requires. It does not
              report current status.
            </p>
          </div>
          <table className="t">
            <thead>
              <tr>
                <th scope="col" style={{ width: '24%' }}>Step</th>
                <th scope="col" style={{ width: '34%' }}>What has to hold</th>
                <th scope="col" style={{ width: '21%' }}>Codex</th>
                <th scope="col" style={{ width: '21%' }}>Claude Code</th>
              </tr>
            </thead>
            <tbody>
              {releaseMatrix.map(({ step, holds, codex, claudeCode }) => (
                <tr key={step}><th scope="row">{step}</th><td>{holds}</td><td>{codex}</td><td>{claudeCode}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mech">
          <div className="say">
            <h3>Real use decides what changes</h3>
            <p>Failures from daily work feed the next version.</p>
          </div>
          <div>
            <div className="loop-box">
              <ol className="loop" ref={loop}>
                <li>A run fails in real use</li>
                <li>The failure becomes a rule</li>
                <li>An eval scenario covers it</li>
                <li>Both ship in the next version</li>
              </ol>
              <MetalEdges list={loop} />
            </div>
            <dl className="pair">
              <div><dt>reflect</dt><dd>Mines a session for lessons.</dd></div>
              <div>
                <dt>no-prose</dt>
                <dd>Audits agent-facing markdown and moves rules out of prose and into checks.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
