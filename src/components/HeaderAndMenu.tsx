'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/portfolio';

interface HeaderAndMenuProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'HOME', href: '#hero' },
  { label: 'SERVICES', href: '#services' },
  { label: 'WORKS', href: '#works' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export function HeaderAndMenu({ onOpenContact }: HeaderAndMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('HOME');
  const [timeStr, setTimeStr] = useState('5:45 PM');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('PKT');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (label: string, href: string) => {
    setActiveNav(label);
    setMenuOpen(false);
    if (label === 'CONTACT') {
      setTimeout(() => onOpenContact(), 280);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled && !menuOpen ? 'scrolled' : ''}`}>
        <div className="header-left">
          <a
            href="#hero"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {PROFILE.brand}
            <sup>®</sup>
          </a>

          <div className="header-meta" aria-label="Local time in Lahore, Pakistan">
            <span>{PROFILE.location}</span>
            <strong>{timeStr}</strong>
          </div>

          <a href={`mailto:${PROFILE.email}`} className="header-email">
            {PROFILE.email}
          </a>
        </div>

        <div className="header-right">
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
          >
            <span>CONTACT NOW</span>
          </button>

          <button
            type="button"
            className={`menu-trigger ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 3L13 13M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <span className="menu-dots" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Full-Screen Animated Curtain Overlay Menu (Video 00:42 - 00:45) */}
      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="menu-nav-list" aria-label="Primary overlay navigation">
          {NAV_ITEMS.map((item, idx) => (
            <div key={item.label} className="menu-nav-item">
              <a
                href={item.href}
                className={`menu-nav-link ${activeNav === item.label ? 'active' : ''}`}
                style={{ transitionDelay: menuOpen ? `${0.08 + idx * 0.06}s` : '0s' }}
                onMouseEnter={() => setActiveNav(item.label)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.label, item.href);
                }}
              >
                {item.label}
              </a>
            </div>
          ))}
        </nav>

        <div className="menu-footer">
          <span>©2026 {PROFILE.fullName.toUpperCase()}</span>
          <div className="menu-socials">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GITHUB
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LINKEDIN
            </a>
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer">
              RESUME
            </a>
          </div>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
      </div>
    </>
  );
}
