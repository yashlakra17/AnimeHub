import React, { useState, useEffect, useCallback } from "react";
import {
  Play,
  Info,
  X,
  Star,
  Clock,
  Film,
  Eye,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/HeroSlider.css";

// ── Details Modal ──────────────────────────────────────────────
const DetailsModal = ({ anime, onClose, onWatch }) => {
  if (!anime) return null;
  return (
    <div
      className="hs-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="hs-modal-box">
        <button className="hs-modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        <div className="hs-modal-hero">
          <img
            src={anime.image}
            alt={anime.title}
            className="hs-modal-img"
            onError={(e) =>
              (e.target.src = `https://picsum.photos/400/600?random=${anime.id}`)
            }
          />
          <div className="hs-modal-img-overlay" />
          <div className="hs-modal-img-info">
            <h2 className="hs-modal-title">{anime.title}</h2>
            {anime.titleJP && (
              <p className="hs-modal-title-jp">{anime.titleJP}</p>
            )}
          </div>
        </div>
        <div className="hs-modal-body">
          <div className="hs-modal-badges">
            <span className="hs-badge hs-badge-gold">⭐ {anime.rating}/10</span>
            <span className="hs-badge hs-badge-blue">{anime.episodes} eps</span>
            <span className="hs-badge hs-badge-green">
              {anime.status || "Ongoing"}
            </span>
            <span className="hs-badge hs-badge-purple">{anime.genre}</span>
          </div>
          <p className="hs-modal-desc">{anime.description}</p>
          <div className="hs-modal-stats">
            <div className="hs-stat">
              <Eye size={15} />
              <span>{(anime.views || 0).toLocaleString()} views</span>
            </div>
            <div className="hs-stat">
              <Heart size={15} />
              <span>{(anime.likes || 0).toLocaleString()} likes</span>
            </div>
            <div className="hs-stat">
              <Film size={15} />
              <span>{anime.studio || "Unknown"}</span>
            </div>
            <div className="hs-stat">
              <Clock size={15} />
              <span>{anime.releaseDate || "2024"}</span>
            </div>
          </div>
          <div className="hs-modal-tags">
            {(anime.tags || []).map((t) => (
              <span key={t} className="hs-modal-tag">
                #{t}
              </span>
            ))}
          </div>
          <button
            className="hs-modal-watch-btn"
            onClick={() => {
              onClose();
              onWatch(anime.id);
            }}
          >
            <Play size={18} fill="white" /> Watch Now
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Trailer Modal ──────────────────────────────────────────────
const TrailerModal = ({ anime, onClose }) => {
  if (!anime) return null;
  return (
    <div
      className="hs-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="hs-trailer-box">
        <div className="hs-trailer-header">
          <span>{anime.title} — Official Trailer</span>
          <button className="hs-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="hs-trailer-frame">
          {anime.trailer ? (
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/OogqtP3BvJY?si=iZCKVqT1-rTJveKD"
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          ) : (
            <div className="hs-trailer-placeholder">
              <div className="hs-trailer-play-icon">▶</div>
              <p>Trailer not available for this title</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Main HeroSlider ────────────────────────────────────────────
const HeroSlider = ({ animeList = [] }) => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [detailsAnime, setDetailsAnime] = useState(null);
  const [trailerAnime, setTrailerAnime] = useState(null);
  const navigate = useNavigate();

  const slides = animeList.slice(0, 5);
  const N = slides.length;
  const DURATION = 7000;

const goTo = useCallback((idx) => {
  if (transitioning || idx === current) return;

  setTransitioning(true);
  setPrev(current);
  setCurrent(idx);
  setProgress(0);

  setTimeout(() => {
    setTransitioning(false);
    setPrev(null);
  }, 1000);
}, [transitioning, current]);

useEffect(() => {
  if (!autoPlay || N === 0) return;

  setProgress(0);
  let p = 0;
  const step = 100 / (DURATION / 50);

  const prog = setInterval(() => {
    p += step;
    setProgress(Math.min(p, 100));
  }, 50);

  const adv = setTimeout(() => goTo((current + 1) % N), DURATION);

  return () => {
    clearInterval(prog);
    clearTimeout(adv);
  };
}, [autoPlay, current, N, goTo]);

  const handlePrev = () => {
    setAutoPlay(false);
    goTo((current - 1 + N) % N);
    setTimeout(() => setAutoPlay(true), 10000);
  };
  const handleNext = () => {
    setAutoPlay(false);
    goTo((current + 1) % N);
    setTimeout(() => setAutoPlay(true), 10000);
  };
  const handleDot = (i) => {
    setAutoPlay(false);
    goTo(i);
    setTimeout(() => setAutoPlay(true), 10000);
  };

  if (N === 0) return null;
  const anime = slides[current];

  return (
    <>
      <section className="hs-root">
        {/* ── Background slides ── */}
        <div className="hs-bg">
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={`hs-bg-slide${i === current ? " hs-active" : ""}${i === prev ? " hs-exit" : ""}`}
            >
              <img
                src={s.image}
                alt={s.title}
                className="hs-bg-img"
                onError={(e) =>
                  (e.target.src = `https://picsum.photos/1600/900?random=${s.id}`)
                }
              />
            </div>
          ))}
          <div className="hs-overlay-l" />
          <div className="hs-overlay-b" />
          <div className="hs-scanlines" />
        </div>

        {/* ── Particles ── */}
        <div className="hs-particles" aria-hidden="true">
          {[...Array(14)].map((_, i) => (
            <div key={i} className="hs-particle" style={{ "--pi": i }} />
          ))}
        </div>

        {/* ── Left content panel ── */}
        <div className="hs-panel" key={current}>
          <div className="hs-eyebrow">
            <span className="hs-num">
              {String(current + 1).padStart(2, "0")}
            </span>
            <div className="hs-num-bar" />
            <span className="hs-num-total">{String(N).padStart(2, "0")}</span>
            <span className="hs-genre-pill">{anime.genre || "Anime"}</span>
          </div>

          <h1 className="hs-title">{anime.title}</h1>
          {anime.titleJP && <p className="hs-title-jp">{anime.titleJP}</p>}

          <div className="hs-meta">
            <span className="hs-meta-badge hs-meta-star">
              <Star size={12} fill="currentColor" /> {anime.rating}
            </span>
            <span className="hs-meta-item">
              <Film size={12} /> {anime.episodes} eps
            </span>
            <span className="hs-meta-dot" />
            <span className="hs-meta-item">{anime.status || "Ongoing"}</span>
            {anime.studio && (
              <>
                <span className="hs-meta-dot" />
                <span className="hs-meta-item">{anime.studio}</span>
              </>
            )}
          </div>

          <p className="hs-desc">
            {(anime.description || "").substring(0, 150)}...
          </p>

          {/* ── Buttons ── */}
          <div className="hs-actions">
            <button
              className="hs-btn-watch"
              onClick={() => navigate(`/watch/${anime.id}`)}
            >
              <span className="hs-btn-glow" />
              <Play size={17} fill="white" />
              Watch Now
            </button>

            <button
              className="hs-btn-details"
              onClick={() => setDetailsAnime(anime)}
            >
              <Info size={17} />
              Details
            </button>

            <button
              className="hs-btn-trailer"
              onClick={() => setTrailerAnime(anime)}
            >
              <Film size={17} />
              Trailer
            </button>
          </div>

          <div className="hs-tags">
            {(anime.tags || []).slice(0, 5).map((t) => (
              <span key={t} className="hs-tag">
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right thumbnail strip ── */}
        <div className="hs-thumbs">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className={`hs-thumb${i === current ? " hs-thumb-active" : ""}`}
              onClick={() => handleDot(i)}
            >
              <img
                src={s.image}
                alt={s.title}
                onError={(e) =>
                  (e.target.src = `https://picsum.photos/160/100?random=${s.id}`)
                }
              />
              <div className="hs-thumb-glass">
                <span>{s.title}</span>
              </div>
              {i === current && (
                <div className="hs-thumb-bar">
                  <div
                    className="hs-thumb-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* ── Arrows ── */}
        <button className="hs-arrow hs-arrow-l" onClick={handlePrev}>
          <ChevronLeft size={24} />
        </button>
        <button className="hs-arrow hs-arrow-r" onClick={handleNext}>
          <ChevronRight size={24} />
        </button>

        {/* ── Dots ── */}
        <div className="hs-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hs-dot${i === current ? " hs-dot-active" : ""}`}
              onClick={() => handleDot(i)}
            />
          ))}
        </div>

        {/* ── Progress ── */}
        <div className="hs-progress">
          <div className="hs-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      {detailsAnime && (
        <DetailsModal
          anime={detailsAnime}
          onClose={() => setDetailsAnime(null)}
          onWatch={(id) => navigate(`/watch/${id}`)}
        />
      )}
      {trailerAnime && (
        <TrailerModal
          anime={trailerAnime}
          onClose={() => setTrailerAnime(null)}
        />
      )}
    </>
  );
};

export default HeroSlider;
