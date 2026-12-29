import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#playbooks', label: 'Playbooks' },
  { href: '#principles', label: 'Principles' },
  { href: '#install', label: 'Install' },
  { href: 'https://github.com/CarlosHenriqr/cstack', label: 'GitHub' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      burger.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="mark" href="#top">cstack</a>
        <button
          ref={burger}
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" className={open ? 'links open' : 'links'} aria-label="Main">
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
          <a className="solid" href="#install" onClick={close}>See install steps</a>
        </nav>
      </div>
    </header>
  );
}
