export function Problem() {
  return (
    <section className="band raised" id="problem">
      <div className="wrap">
        <div className="head"><h2>Three costs of starting from a blank prompt</h2></div>
        <ul className="pains">
          <li>
            <h3>You explain your process again in every session.</h3>
            <p className="mute">
              <code className="route">cstack-mode</code> loads from a SessionStart hook, classifies the task and
              picks the playbook. You state the task and skip the briefing.
            </p>
          </li>
          <li>
            <h3>The strong model is busy with mechanical work.</h3>
            <p className="mute">
              <code className="route">setup-cstack</code> assigns a model to each role. A cheap one takes the
              mechanical work, and the strong one is kept for judgment.
            </p>
          </li>
          <li>
            <h3>The agent makes the same mistake twice.</h3>
            <p className="mute">
              <code className="route">reflect</code> mines the session for lessons. A repeated failure becomes a
              rule in the skill or an automated check.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
