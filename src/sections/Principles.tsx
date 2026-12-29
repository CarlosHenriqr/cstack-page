import { BeamCards } from '../components/BeamCards';
import { principles } from '../data/principles';

const cards = principles.map(({ title, text }) => ({
  id: title,
  content: <><h3>{title}</h3><p>{text}</p></>,
}));

export function Principles() {
  return (
    <section className="band" id="principles">
      <div className="wrap">
        <h2 className="quiet">Core principles</h2>
        <BeamCards className="rules" cards={cards} />
      </div>
    </section>
  );
}
