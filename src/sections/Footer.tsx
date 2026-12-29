import { ArrowIcon } from '../components/ArrowIcon';
import { MetalCircle } from '../components/effects/Metal';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <a className="mark" href="#top">cstack</a>
        <MetalCircle>
          <a className="circle" href="#top" aria-label="Back to top"><ArrowIcon direction="up" /></a>
        </MetalCircle>
      </div>
    </footer>
  );
}
