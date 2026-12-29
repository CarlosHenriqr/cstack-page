import { useState } from 'react';
import { skillGroups } from '../data/skills';
import { Orb } from './effects/Orb';

const ALL = 'all';
const filters = [{ id: ALL, filter: 'All' }, ...skillGroups];

export function SkillCatalog() {
  const [selected, setSelected] = useState(ALL);
  return (
    <>
      <div className="filter" role="group" aria-label="Filter skills by group">
        {filters.map(({ id, filter }) => (
          <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
            {filter}
          </button>
        ))}
      </div>
      {skillGroups.map(({ id, title, orb, skills }) => (
        <div
          key={id}
          className="group"
          style={{ display: selected === ALL || selected === id ? 'grid' : 'none' }}
        >
          <div className="kind"><Orb state={orb} size={64} /><h3>{title}</h3></div>
          <dl>
            {skills.map(({ name, does }) => (
              <div key={name}><dt>{name}</dt><dd>{does}</dd></div>
            ))}
          </dl>
        </div>
      ))}
    </>
  );
}
