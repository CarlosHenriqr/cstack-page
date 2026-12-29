import { MetalButton, MetalCircle, MetalWord, VersionBadge } from '../components/effects/Metal';
import { ArrowIcon } from '../components/ArrowIcon';
import { Terminal } from '../components/Terminal';

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Give your agent a <span className="metal-word"><MetalWord>process</MetalWord>,</span> not another prompt.
        </h1>
        <div className="stage">
          <div className="pitch">
            <div className="version"><VersionBadge>v0.16.3 · 27 skills</VersionBadge></div>
            <p>
              cstack is a plugin for Codex and Claude Code, installed from one repo. It gives every session the
              same working mode, principles and playbooks.
            </p>
            <div className="actions">
              <MetalButton><a className="cta" href="#install">See install steps</a></MetalButton>
              <a className="plain" href="#playbooks">Browse the playbooks</a>
            </div>
            <div className="cue">
              <MetalCircle>
                <a className="circle" href="#problem" aria-label="Scroll to the next section">
                  <ArrowIcon direction="down" />
                </a>
              </MetalCircle>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  );
}
