import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import React from "react";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "World", to: "/world-news" },
  { label: "Technology", to: "/Technews" },
  { label: "Business", to: "/stock-market" },
  { label: "Sports", to: "/football" },
  { label: "Entertainment", to: "/entertainment" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("drawer-is-open", open);
    return () => document.body.classList.remove("drawer-is-open");
  }, [open]);

  return (
    <>
      <header className="site-header">
        <nav className="nav-inner" aria-label="Main navigation">
          <Link className="brand" to="/" onClick={() => setOpen(false)}>
            <img className="brand-logo" src="/IMG-20251206-WA0016.jpg" alt="" />
            <span>
              Sofotonic Brief<small>A SOFOTONIC NEWSROOM</small>
            </span>
          </Link>
          <div className="nav-links">
            {links.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
          <a className="nav-cta" href="#headlines">
            Get the brief <FiArrowUpRight />
          </a>
          <button
            className="mobile-menu"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <FiMenu />
          </button>
        </nav>
      </header>
      <div
        className={`drawer-scrim ${open ? "scrim-visible" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`side-drawer ${open ? "drawer-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="drawer-top">
          <Link className="brand" to="/" onClick={() => setOpen(false)}>
            <img className="brand-logo" src="/IMG-20251206-WA0016.jpg" alt="" />
            <span>
              Sofotonic Brief<small>A SOFOTONIC NEWSROOM</small>
            </span>
          </Link>
          <button
            className="drawer-close"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>
        </div>
        <p className="drawer-label">EXPLORE THE NEWS</p>
        <div className="drawer-links">
          {links.map((link, index) => (
            <Link key={link.label} to={link.to} onClick={() => setOpen(false)}>
              <span className="drawer-index">0{index + 1}</span>
              {link.label}
              <FiArrowUpRight />
            </Link>
          ))}
        </div>
        <a
          className="drawer-brief-link"
          href="#headlines"
          onClick={() => setOpen(false)}
        >
          Browse today’s headlines <FiArrowUpRight />
        </a>
        <div className="drawer-footer">
          Sofotonic Brief <span>·</span> Independent perspective, daily.
        </div>
      </aside>
      <div className="nav-spacer" />
    </>
  );
}
