'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { NAV_LINKS } from '@/lib/constants';
import { profile } from '@/data/profile';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  useEffect(() => {
    const sections = NAV_LINKS.map(link => document.querySelector(link.href));
    const track = () => {
      let current = '';
      sections.forEach(section => {
        if (section && section.getBoundingClientRect().top <= 140) current = `#${section.id}`;
      });
      setActive(current);
    };
    track();
    window.addEventListener('scroll', track, { passive: true });
    return () => window.removeEventListener('scroll', track);
  }, []);

  return (
    <header ref={header} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="wrap bar" aria-label="Main">
        <a href="#main" className="brand" aria-label={`SP — ${profile.name}, home`} onClick={() => setOpen(false)}>
          <span aria-hidden="true">✳</span> SP
        </a>
        <div className="primary-links">
          {NAV_LINKS.slice(0, 3).map(link => (
            <a key={link.href} href={link.href} aria-current={active === link.href ? 'location' : undefined}
              onClick={() => setOpen(false)}>{link.label}</a>
          ))}
        </div>
        <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>Contact <FiArrowUpRight /></a>
        <ThemeToggle />
        <button className="icon-button" ref={toggle} aria-controls="index" aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div id="index" hidden={!open}>
          {NAV_LINKS.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
              aria-current={active === link.href ? 'location' : undefined}>
              <span className="micro">0{i + 1}</span>{link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
