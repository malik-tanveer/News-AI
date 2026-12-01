import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-number">404</div>
      <span className="info-kicker">A STORY STILL TO BE FOUND</span>
      <h1>
        This page took
        <br />
        <em>a wrong turn.</em>
      </h1>
      <p>The address may be outdated, or the page may have moved.</p>
      <Link to="/" className="not-found-link">
        <FiArrowLeft /> Back to the headlines
      </Link>
    </main>
  );
}
