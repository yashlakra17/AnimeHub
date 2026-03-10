import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  Star,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Github,
  Plus,
  ChevronUp,
  Flame,
  Clock,
  CheckCircle,
  TrendingUp,
  ChevronDown,
  Play,
  Grid,
  List,
  ArrowUp,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import "../styles/AnimeWebsite.css";

import { useNavigate } from "react-router-dom";

// ── Genre data with emoji icons ─────────────────────────────
const GENRES = [
  { name: "All", emoji: "🌐" },
  { name: "Action", emoji: "⚔️" },
  { name: "Adventure", emoji: "🗺️" },
  { name: "Comedy", emoji: "😄" },
  { name: "Drama", emoji: "🎭" },
  { name: "Fantasy", emoji: "🧙" },
  { name: "Horror", emoji: "👻" },
  { name: "Isekai", emoji: "🌀" },
  { name: "Mecha", emoji: "🤖" },
  { name: "Mystery", emoji: "🔍" },
  { name: "Romance", emoji: "💕" },
  { name: "School", emoji: "🎓" },
  { name: "Sci-Fi", emoji: "🚀" },
  { name: "Slice of Life", emoji: "🌸" },
  { name: "Sports", emoji: "⚽" },
  { name: "Supernatural", emoji: "✨" },
  { name: "Thriller", emoji: "🔪" },
];

const SOCIAL = [
  {
    icon: Instagram,
    name: "Instagram",
    username: "yashlakra@0117",
    color: "#E4405F",
  },
  {
    icon: Facebook,
    name: "Facebook",
    username: "AnimeLover",
    color: "#1877F2",
    link: "https://www.facebook.com/AnimeLover",
  },
  { icon: Twitter, name: "Twitter", username: "@AnimeNerd", color: "#1DA1F2" },
  {
    icon: Youtube,
    name: "YouTube",
    username: "AnimeChannel",
    color: "#FF0000",
  },
  {
    icon: Linkedin,
    name: "LinkedIn",
    username: "AnimeStudio",
    color: "#0A66C2",
  },
  { icon: Github, name: "GitHub", username: "AnimeDev", color: "#e2e8f0" },
];

const COMMENTS = [
  {
    id: 1,
    author: "AnimeLover",
    avatar: "🦊",
    content: "Jujutsu Kaisen season 2 is absolutely insane!!",
    time: "2 min ago",
    emoji: "🔥🔥",
  },
  {
    id: 2,
    author: "MangaReader",
    avatar: "📚",
    content: "Demon Slayer animation is unreal",
    time: "8 min ago",
    emoji: "😍",
  },
  {
    id: 3,
    author: "AnimeNerd",
    avatar: "🤓",
    content: "Best episode of the year fr",
    time: "15 min ago",
    emoji: "",
  },
  {
    id: 4,
    author: "OtakuKing",
    avatar: "👑",
    content: "One Piece gear 5 broke the internet!",
    time: "22 min ago",
    emoji: "💥",
  },
];

// ── Scroll-to-top button ─────────────────────────────────────
const ScrollTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!show) return null;
  return (
    <button
      className="aw-scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      title="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
};

// ── Anime Card ───────────────────────────────────────────────
const AnimeCard = ({ anime, idx, onWatch }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="aw-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ animationDelay: `${(idx % 7) * 60}ms` }}
    >
      <div className="aw-card-img-wrap">
        <img
          src={anime.image}
          alt={anime.title}
          className="aw-card-img"
          onError={(e) =>
            (e.target.src = `https://picsum.photos/200/280?random=${anime.id}`)
          }
        />
        <div className="aw-card-overlay" />

        {/* Status badge */}
        <span
          className={`aw-card-status ${anime.completed ? "completed" : "ongoing"}`}
        >
          {anime.completed ? "✓ Done" : "● Airing"}
        </span>

        {/* Rating badge */}
        <span className="aw-card-rating">
          <Star size={11} fill="currentColor" /> {anime.rating}
        </span>

        {/* Hover overlay */}
        {hovered && (
          <div className="aw-card-hover">
            <button className="aw-card-play" onClick={() => onWatch(anime)}>
              <Play size={18} fill="white" /> Watch
            </button>
            <button className="aw-card-fav">
              <Heart size={15} /> Save
            </button>
          </div>
        )}
      </div>
      <div className="aw-card-info">
        <h3 className="aw-card-title">{anime.title}</h3>
        {anime.titleJP && <p className="aw-card-jp">{anime.titleJP}</p>}
        <p className="aw-card-meta">
          {anime.episodes} eps · {anime.genre}
        </p>
      </div>
    </div>
  );
};

// ── Top Airing Tab Content ───────────────────────────────────
const TopAiringSection = ({ animeList }) => {
  const [activeTab, setActiveTab] = useState("airing");

  const tabs = [
    {
      id: "airing",
      label: "Top Airing",
      icon: <Flame size={14} />,
      filter: (a) => !a.completed,
    },
    {
      id: "latest",
      label: "Latest",
      icon: <Clock size={14} />,
      filter: (a, i, arr) =>
        [...arr]
          .sort(
            (x, y) =>
              new Date(y.releaseDate || 0) - new Date(x.releaseDate || 0),
          )
          .indexOf(a) < 5,
    },
    {
      id: "completed",
      label: "Completed",
      icon: <CheckCircle size={14} />,
      filter: (a) => a.completed,
    },
    {
      id: "trending",
      label: "Trending",
      icon: <TrendingUp size={14} />,
      filter: (a, i, arr) =>
        [...arr].sort((x, y) => (y.views || 0) - (x.views || 0)).indexOf(a) < 5,
    },
  ];

  const getList = () => {
    const tab = tabs.find((t) => t.id === activeTab);
    return animeList.filter(tab.filter).slice(0, 5);
  };

  const rankColors = ["#f59e0b", "#94a3b8", "#cd7c2f", "#667eea", "#667eea"];

  return (
    <section className="aw-section">
      <div className="aw-section-head">
        <div className="aw-section-title-row">
          <span className="aw-section-bar" />
          <h2 className="aw-section-title">Rankings</h2>
        </div>
        <div className="aw-tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`aw-tab ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="aw-ranking-list">
        {getList().map((anime, idx) => (
          <div key={anime.id} className="aw-rank-item">
            <span className="aw-rank-num" style={{ color: rankColors[idx] }}>
              {idx === 0
                ? "🥇"
                : idx === 1
                  ? "🥈"
                  : idx === 2
                    ? "🥉"
                    : `#${idx + 1}`}
            </span>
            <img
              src={anime.image}
              alt={anime.title}
              className="aw-rank-thumb"
              onError={(e) =>
                (e.target.src = `https://picsum.photos/60/80?random=${anime.id}`)
              }
            />
            <div className="aw-rank-info">
              <span className="aw-rank-title">{anime.title}</span>
              {anime.titleJP && (
                <span className="aw-rank-jp">{anime.titleJP}</span>
              )}
              <span className="aw-rank-meta">
                ⭐ {anime.rating} · {anime.episodes} eps
                {anime.views
                  ? ` · ${(anime.views / 1000).toFixed(0)}K views`
                  : ""}
              </span>
            </div>
            <span
              className={`aw-rank-badge ${anime.completed ? "done" : "airing"}`}
            >
              {anime.completed ? "Done" : "Airing"}
            </span>
          </div>
        ))}
        {getList().length === 0 && (
          <p className="aw-empty">No anime in this category yet.</p>
        )}
      </div>
    </section>
  );
};

// ── Main Component ───────────────────────────────────────────
const AnimeWebsite = ({ animeList = [] }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [commentTab, setCommentTab] = useState("newest");
  const [showSocialMenu, setShowSocialMenu] = useState(false);
  const [showMore, setShowMore] = useState(false); // false=7, true=14
  const [filteredAnime, setFilteredAnime] = useState([]);
  const navigate = useNavigate();

  // Filter by genre
  useEffect(() => {
    if (selectedGenre === "All") {
      setFilteredAnime(animeList);
    } else {
      setFilteredAnime(
        animeList.filter(
          (a) =>
            a.genre === selectedGenre || (a.tags || []).includes(selectedGenre),
        ),
      );
    }
    setShowMore(false); // reset pagination on genre change
  }, [selectedGenre, animeList]);

  const INITIAL_COUNT = 7;
  const EXPANDED_COUNT = 14;
  const displayCount = showMore ? EXPANDED_COUNT : INITIAL_COUNT;
  const displayedAnime = filteredAnime.slice(0, displayCount);
  const hasMore = filteredAnime.length > INITIAL_COUNT;

  const handleWatch = (anime) => {
    navigate(`/watch/${anime.id}`);
    toast.info(`▶ Now watching: ${anime.title}`, { position: "top-right" });
  };

  const handleSocial = (s) => {
    toast.info(`Follow us on ${s.name}: ${s.username}`, {
      position: "bottom-right",
    });
  };

  return (
    <div className="anime-website">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

      {/* ── Floating Social — LEFT side ── */}
      <div className="aw-social-float left">
        <button
          className={`aw-social-toggle ${showSocialMenu ? "open" : ""}`}
          onClick={() => setShowSocialMenu((p) => !p)}
          title="Social links"
        >
          <Plus size={22} />
        </button>
        {showSocialMenu && (
          <div className="aw-social-items">
            {SOCIAL.map((s, i) => {
              const Icon = s.icon;
              return (
                <button
                  key={i}
                  className="aw-social-item"
                  onClick={() => handleSocial(s)}
                  style={{ "--sc": s.color, animationDelay: `${i * 40}ms` }}
                  title={s.name}
                >
                  <Icon size={18} style={{ color: s.color }} />
                  <span className="aw-social-label">{s.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Scroll-to-top — RIGHT side ── */}
      <ScrollTop />

      {/* Navbar */}
      <Navbar
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        onLogout={() => {
          setIsAuthenticated(false);
          setCurrentUser(null);
        }}
        onNavigateAdmin={() => navigate("/admin")}
        onNavigateCommunity={() => navigate("/community")}
      />

      {/* Hero Slider */}
      <HeroSlider animeList={animeList} />

      {/* Main 3-column layout */}
      <div className="main-container">
        {/* ── Left Sidebar — Comments ── */}
        <aside className="comments-sidebar">
          <div className="comments-header">
            <h3 className="comments-title">💬 Community</h3>
            <p className="comments-subtitle">Live anime chatter</p>
          </div>
          <div className="comments-tabs">
            {["newest", "top"].map((t) => (
              <button
                key={t}
                className={`tab-btn ${commentTab === t ? "active" : ""}`}
                onClick={() => setCommentTab(t)}
              >
                {t === "newest" ? "🆕 Newest" : "🔥 Top"}
              </button>
            ))}
          </div>
          <div className="comments-list">
            {COMMENTS.map((c, idx) => (
              <div
                key={c.id}
                className="comment-item"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="comment-avatar">{c.avatar}</div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{c.author}</span>
                    <span className="comment-time">{c.time}</span>
                  </div>
                  <p className="comment-text">{c.content}</p>
                  {c.emoji && <p className="comment-emoji">{c.emoji}</p>}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* ── Center Content ── */}
        <div className="center-content">
          {/* Featured Anime */}
          <section className="aw-section">
            <div className="aw-section-head">
              <div className="aw-section-title-row">
                <span className="aw-section-bar" />
                <h2 className="aw-section-title">
                  {selectedGenre === "All"
                    ? "Featured Anime"
                    : `${selectedGenre} Anime`}
                </h2>
                {selectedGenre !== "All" && (
                  <span className="aw-genre-active-pill">
                    {GENRES.find((g) => g.name === selectedGenre)?.emoji}{" "}
                    {selectedGenre}
                    <button
                      onClick={() => setSelectedGenre("All")}
                      className="aw-pill-clear"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
              <span className="aw-count-badge">
                {filteredAnime.length} titles
              </span>
            </div>

            {filteredAnime.length === 0 ? (
              <div className="aw-empty-state">
                <span>😶</span>
                <p>
                  No anime found in <strong>{selectedGenre}</strong>
                </p>
                <button
                  onClick={() => setSelectedGenre("All")}
                  className="aw-reset-btn"
                >
                  Show All
                </button>
              </div>
            ) : (
              <>
                <div className="anime-grid aw-featured-grid">
                  {displayedAnime.map((anime, idx) => (
                    <AnimeCard
                      key={anime.id}
                      anime={anime}
                      idx={idx}
                      onWatch={handleWatch}
                    />
                  ))}
                </div>

                {/* Show More / Less */}
                <div className="aw-more-row">
                  {hasMore ? (
                    <button
                      className={`aw-more-btn ${showMore ? "less" : "more"}`}
                      onClick={() => setShowMore((p) => !p)}
                    >
                      {showMore ? (
                        <>
                          <ChevronUp size={16} /> Show Less
                        </>
                      ) : (
                        <>
                          <ChevronDown size={16} /> Show More (
                          {filteredAnime.length - INITIAL_COUNT} more)
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="aw-all-shown">
                      ✓ All {filteredAnime.length} titles shown
                    </span>
                  )}
                </div>
              </>
            )}
          </section>

          {/* Rankings / Top Airing with tabs */}
          <TopAiringSection animeList={animeList} />

          {/* Continue Watching */}
          <section className="aw-section">
            <div className="aw-section-head">
              <div className="aw-section-title-row">
                <span className="aw-section-bar" />
                <h2 className="aw-section-title">Continue Watching</h2>
              </div>
            </div>
            <div className="continue-grid">
              {animeList.slice(0, 4).map((anime, idx) => {
                const prog = Math.floor(Math.random() * 85) + 10;
                return (
                  <div
                    key={anime.id}
                    className="continue-card"
                    style={{ animationDelay: `${idx * 80}ms` }}
                  >
                    <div
                      className="continue-image"
                      style={{
                        backgroundImage: `url('${anime.image}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="continue-info">
                      <h4 className="continue-title">{anime.title}</h4>
                      <div className="aw-prog-wrap">
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${prog}%` }}
                          />
                        </div>
                        <span className="aw-prog-label">{prog}%</span>
                      </div>
                      <button
                        className="btn-resume"
                        onClick={() => handleWatch(anime)}
                      >
                        <Play size={14} fill="white" /> Resume
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* ── Right Sidebar — Genres ── */}
        <aside className="genres-sidebar">
          <div className="genres-header">
            <h3 className="genres-title">🎌 Genres</h3>
            <div className="header-accent" />
          </div>
          <div className="aw-genre-grid">
            {GENRES.map((g) => (
              <button
                key={g.name}
                className={`aw-genre-chip ${selectedGenre === g.name ? "active" : ""}`}
                onClick={() => setSelectedGenre(g.name)}
                title={g.name}
              >
                <span className="aw-genre-emoji">{g.emoji}</span>
                <span className="aw-genre-name">{g.name}</span>
                <span className="aw-genre-count">
                  {g.name === "All"
                    ? animeList.length
                    : animeList.filter(
                        (a) =>
                          a.genre === g.name || (a.tags || []).includes(g.name),
                      ).length}
                </span>
              </button>
            ))}
          </div>

          {/* Mini preview of filtered */}
          {selectedGenre !== "All" && (
            <div className="aw-genre-preview">
              <p className="aw-genre-preview-label">
                {GENRES.find((g) => g.name === selectedGenre)?.emoji}{" "}
                {selectedGenre} — {filteredAnime.length} titles
              </p>
              <div className="aw-genre-preview-grid">
                {filteredAnime.slice(0, 4).map((a) => (
                  <div
                    key={a.id}
                    className="aw-preview-thumb"
                    onClick={() => handleWatch(a)}
                  >
                    <img
                      src={a.image}
                      alt={a.title}
                      onError={(e) =>
                        (e.target.src = `https://picsum.photos/80/110?random=${a.id}`)
                      }
                    />
                    <div className="aw-preview-overlay">{a.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <div className="footer-logo-icon">A</div>
                <span className="footer-logo-text">AnimeHub</span>
              </div>
              <p className="footer-description">
                Your ultimate destination for anime streaming and community.
                Watch, discover, and connect.
              </p>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Browse</h4>
              <ul className="footer-links">
                <li>
                  <a href="#">New Releases</a>
                </li>
                <li>
                  <a href="#">Top Rated</a>
                </li>
                <li>
                  <a href="#">Popular</a>
                </li>
                <li>
                  <a href="#">Completed</a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Community</h4>
              <ul className="footer-links">
                <li>
                  <a href="#">Forums</a>
                </li>
                <li>
                  <a href="#">News</a>
                </li>
                <li>
                  <a href="#">Watch Together</a>
                </li>
                <li>
                  <a href="#">Discord</a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Connect</h4>
              <ul className="footer-links">
                <li>
                  <a href="#">Twitter</a>
                </li>
                <li>
                  <a href="#">Instagram</a>
                </li>
                <li>
                  <a href="#">Reddit</a>
                </li>
                <li>
                  <a href="#">GitHub</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              © 2025 AnimeHub. All rights reserved. Crafted with ❤️ for anime
              lovers worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AnimeWebsite;
