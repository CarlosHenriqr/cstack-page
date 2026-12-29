import { SkillCatalog } from '../components/SkillCatalog';

export function Playbooks() {
  return (
    <section className="band raised" id="playbooks">
      <div className="wrap">
        <div className="head">
          <h2>27 skills, grouped by what you need to do</h2>
          <p>
            They come from workflows Carlos uses daily. A new skill lands only after he has run the workflow by
            hand a few times.
          </p>
        </div>
        <SkillCatalog />
        <p className="mute closing">
          The plugin also carries 17 principle leaves, 2 delegate agents, a SessionStart hook, invariant checks
          and a changelog updated every release.
        </p>
      </div>
    </section>
  );
}
