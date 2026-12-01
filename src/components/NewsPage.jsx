import { useCallback, useEffect, useState } from "react";
import {
  FiArrowUpRight,
  FiClock,
  FiSearch,
  FiSettings,
  FiZap,
} from "react-icons/fi";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const categories = [
  "Top stories",
  "World",
  "Technology",
  "Business",
  "Sports",
  "Science",
];

function timeAgo(value) {
  if (!value) return "Latest";
  const minutes = Math.max(
    1,
    Math.floor((Date.now() - new Date(value).getTime()) / 60000),
  );
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours} hr ago` : `${Math.floor(hours / 24)} days ago`;
}

export default function NewsPage({ keyword = "Latest" }) {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("Top stories");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadNews = useCallback(async () => {
    if (!API_KEY) {
      setError(
        "Add your GNews API key to .env to start reading live headlines.",
      );
      return;
    }
    setLoading(true);
    setError("");
    try {
      const topic = search || (category === "Top stories" ? keyword : category);
      const params = new URLSearchParams({
        q: topic,
        token: API_KEY,
        lang: "en",
        max: "10",
      });
      const response = await fetch(`https://gnews.io/api/v4/search?${params}`);
      const data = await response.json();
      if (!response.ok || !data.articles)
        throw new Error(
          data.errors?.[0] ||
            "Could not load stories. Check your API key and try again.",
        );
      setNews(data.articles);
    } catch (err) {
      setError(err.message || "Something went wrong while loading the news.");
    } finally {
      setLoading(false);
    }
  }, [category, keyword, search]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  const submitSearch = (event) => {
    event.preventDefault();
    setSearch(query.trim());
    setCategory("Top stories");
  };

  return (
    <main className="news-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">
            <FiZap /> THE WORLD, IN FOCUS
          </span>
          <h1>
            Stories that
            <br />
            <em>move the world.</em>
          </h1>
          <p>
            Your daily window into what matters. Fresh perspectives, trusted
            sources, all in one place.
          </p>
          <a className="hero-link" href="#headlines">
            Explore today’s headlines <span>↓</span>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-card">
            <span>THE DAILY BRIEF</span>
            <strong>
              Stay curious.
              <br />
              Stay informed.
            </strong>
            <small>ISSUE Nº 01 · EVERY DAY</small>
          </div>
          <div className="art-stamp">
            READ
            <br />
            WIDER
          </div>
        </div>
        <div className="hero-index">
          <span>01 / 06</span>
          <span>INDEPENDENTLY CURATED</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>
      </section>

      <section className="headlines-section" id="headlines">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">YOUR FRONT PAGE</span>
            <h2>
              Today’s headlines<span className="heading-dot">.</span>
            </h2>
          </div>
          <p>Good stories make sense of a changing world.</p>
        </div>
        <div className="news-controls">
          <div
            className="category-list"
            role="tablist"
            aria-label="News categories"
          >
            {categories.map((item) => (
              <button
                key={item}
                role="tab"
                aria-selected={category === item}
                className={`category-chip ${category === item ? "selected" : ""}`}
                onClick={() => {
                  setCategory(item);
                  setSearch("");
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <form className="search-form" onSubmit={submitSearch}>
            <FiSearch />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a story"
              aria-label="Find a story"
            />
            <button aria-label="Search">↗</button>
          </form>
        </div>

        {error && (
          <div className="status-panel">
            <div className="status-icon">
              <FiSettings />
            </div>
            <div>
              <h3>
                {API_KEY
                  ? "We couldn’t load the headlines"
                  : "Your news desk is almost ready"}
              </h3>
              <p>{error}</p>
              {!API_KEY && (
                <div className="setup-code">
                  <code>VITE_NEWS_API_KEY=your_api_key_here</code>
                  <span>
                    Add this line to a <strong>.env</strong> file in the project
                    root, then restart the app.
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        {loading && (
          <div className="loading-grid" aria-label="Loading headlines">
            {[1, 2, 3].map((n) => (
              <div className="skeleton-card" key={n}>
                <div />
                <span />
                <span />
              </div>
            ))}
          </div>
        )}
        {!loading && news.length > 0 && (
          <div className="article-grid">
            {news.map((article, index) => (
              <article
                className={`article-card ${index === 0 ? "featured-card" : ""}`}
                key={`${article.url}-${index}`}
              >
                <a
                  className="article-image"
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Read ${article.title}`}
                >
                  {article.image ? (
                    <img src={article.image} alt="" loading="lazy" />
                  ) : (
                    <div className="image-placeholder">
                      <span>
                        THE
                        <br />
                        DAILY
                        <br />
                        BRIEF
                      </span>
                    </div>
                  )}
                  <span className="image-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
                <div className="article-content">
                  <div className="article-meta">
                    <span>{article.source?.name || "News desk"}</span>
                    <span>
                      <FiClock /> {timeAgo(article.publishedAt)}
                    </span>
                  </div>
                  <a
                    className="article-title"
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {article.title}
                  </a>
                  {article.description && <p>{article.description}</p>}
                  <a
                    className="read-link"
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read full story <FiArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
        {!loading && !error && !news.length && (
          <div className="empty-state">
            No stories found. Try another topic.
          </div>
        )}
      </section>
      <div className="bottom-note">
        <span>MADE FOR THE CURIOUS</span>
        <span>GOOD NEWS. BETTER CONTEXT.</span>
      </div>
    </main>
  );
}
