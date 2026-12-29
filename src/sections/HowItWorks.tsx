import { Bot } from '../components/effects/Bot';
import { modelRoles } from '../data/roles';

export function HowItWorks() {
  return (
    <section className="band" id="how">
      <div className="wrap">
        <div className="head">
          <h2>How it works</h2>
          <p>
            The hook routes the task, the right model takes it, and the rules travel with any work that is
            delegated.
          </p>
        </div>

        <div className="mech">
          <div className="say">
            <h3>The first line tells you where the task went</h3>
            <p>Every session passes through <code>cstack-mode</code>. Its first reply opens with the route.</p>
            <p><strong>No route line means the hook did not run.</strong></p>
          </div>
          <div>
            <ul className="routes">
              <li><span>Why does this test only fail in CI?</span><code className="route">cstack-mode → why</code></li>
              <li><span>Add CSV export to the orders page.</span><code className="route">cstack-mode → feature</code></li>
              <li><span>Split this class without changing what it does.</span><code className="route">cstack-mode → refactoring</code></li>
              <li><span>What else could this migration break?</span><code className="route">cstack-mode → blast-radius</code></li>
              <li><span lang="pt-BR">Por que o cupom não aplica no checkout?</span><code className="route">cstack-mode → why</code></li>
            </ul>
            <p className="small">
              Example requests. Skills are written in English and answer in your language, Portuguese triggers
              included.
            </p>
          </div>
        </div>

        <div className="mech">
          <div className="say">
            <h3>Each role gets its own model</h3>
            <p><code>setup-cstack</code> writes your choices to <code>cstack-models.md</code>.</p>
            <p>
              After a host migrates its models, setup shows the effort you configured and the effort you actually
              get as two separate values.
            </p>
          </div>
          <div>
            <table className="t">
              <thead>
                <tr>
                  <th scope="col" style={{ width: '30%' }}>Role</th>
                  <th scope="col" style={{ width: '21%' }}>Model tier</th>
                  <th scope="col" style={{ width: '49%' }}>Why</th>
                </tr>
              </thead>
              <tbody>
                {modelRoles.map(({ role, tier, why }) => (
                  <tr key={role}><th scope="row">{role}</th><td>{tier}</td><td>{why}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="small">Example setup. You pick the model for each role.</p>
          </div>
        </div>

        <div className="twin">
          <div>
            <div className="say">
              <h3>Delegated work keeps the rules</h3>
              <p>
                Every subagent kickoff opens with a pointer to <code>worker.md</code>, so a delegate starts from
                the same rules as the main session.
              </p>
            </div>
            <div>
              <div className="kick">
                <div className="first">Read worker.md before you start.</div>
                <div><span className="mute">task</span><span>Add a failing test for the duplicate order email.</span></div>
                <div><span className="mute">scope</span><span>src/queue/ and its tests</span></div>
                <div><span className="mute">return</span><span>the diff and the test output</span></div>
              </div>
              <p className="small">Example kickoff. These two agents ship with the plugin.</p>
              <dl className="pair bots">
                <div>
                  <Bot type="mech" state="working" label="Avatar for cstack-agent" />
                  <dt>cstack-agent</dt>
                  <dd>The default delegate for work the main session hands off.</dd>
                </div>
                <div>
                  <Bot type="droid" state="default" glasses="round" label="Avatar for cstack-reviewer" />
                  <dt>cstack-reviewer</dt>
                  <dd>An independent, read-only reviewer.</dd>
                </div>
              </dl>
            </div>
          </div>
          <div>
            <div className="say">
              <h3>Comparisons run with controls</h3>
              <p>
                “This version feels better” is not a result. When two versions are compared, the eval is set up so
                it can prove the change wrong.
              </p>
            </div>
            <ul className="evals">
              <li>Decision rule<span>Written before the run, so the result cannot move it.</span></li>
              <li>Paired comparison<span>Both versions face the same tasks.</span></li>
              <li>Negative control<span>A case where the change should make no difference.</span></li>
              <li>Blind judge<span>Scores the output without knowing which version wrote it.</span></li>
              <li>Contamination audit<span>Checks that no run saw what it should not have seen.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
