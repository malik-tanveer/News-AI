import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/",
    icon: <FiLinkedin />,
  },
  {
    label: "GitHub",
    href: "https://github.com/malik-tanveer",
    icon: <FiGithub />,
  },
  {
    label: "Portfolio",
    href: "https://tanveer-49ddc.web.app/",
    icon: <FiArrowUpRight />,
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <section className="footer-brand-block">
            <Link className="footer-brand" to="/">
              <img src="/IMG-20251206-WA0016.jpg" alt="Sofotonic logo" />
              <span>Sofotonic Brief</span>
            </Link>
            <p className="footer-tagline">
              Sofotonic Brief — A digital news product by Sofotonic
            </p>
          </section>
          <section className="footer-about">
            <h2>About Sofotonic Brief</h2>
            <p>
              Sofotonic Brief is a digital news platform designed to make global
              stories easier to discover and understand. It brings together
              headlines from trusted news sources across world affairs,
              technology, business, sports, and science.
            </p>
          </section>
          <nav className="footer-social" aria-label="Professional links">
            <h2>Find us online</h2>
            {links.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
                <span>{label}</span>
                <FiArrowUpRight className="footer-link-arrow" />
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Sofotonic Brief. All rights reserved.
          </span>
          <span>
            Created by{" "}
            <a
              href="https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Malik Tanveer
            </a>{" "}
            | Full Stack Developer
          </span>
        </div>
      </div>
    </footer>
  );
}
