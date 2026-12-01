import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

const profiles = [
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

export default function About() {
  return (
    <main className="info-page">
      <div className="info-kicker">SOFOTONIC · OUR NEWSROOM</div>
      <h1>
        About <em>Sofotonic Brief.</em>
      </h1>
      <p className="info-lead">
        A clearer view of the stories shaping our world.
      </p>
      <div className="about-layout">
        <div className="about-copy">
          <h2>News for the curious.</h2>
          <p>
            Sofotonic Brief is a digital news platform designed to make global
            stories easier to discover and understand. It brings together
            headlines from trusted news sources across world affairs,
            technology, business, sports, and science.
          </p>
          <p>
            We believe keeping up with the world should feel thoughtful and
            approachable. Sofotonic Brief brings key topics together in one
            calm, considered reading experience.
          </p>
          <Link className="about-home-link" to="/">
            Explore today’s headlines <FiArrowRight />
          </Link>
        </div>
        <aside className="about-aside">
          <img src="/IMG-20251206-WA0016.jpg" alt="Sofotonic logo" />
          <span>SOFOTONIC BRIEF</span>
          <p>A digital news product by Sofotonic</p>
          <div className="about-links">
            {profiles.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
                {label}
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </aside>
      </div>
      <div className="about-credit">
        Created by{" "}
        <a
          href="https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Malik Tanveer
        </a>{" "}
        <span>| Full Stack Developer</span>
      </div>
    </main>
  );
}
