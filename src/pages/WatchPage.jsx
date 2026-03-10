import React, { useState, useEffect, useRef } from "react";
import "../styles/WatchPage.css";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Play,
  Heart,
  Share2,
  Download,
  Settings,
  Volume2,
  Maximize2,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Star,
  Upload,
  X,
  Link,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Bookmark,
  Bell,
  MoreHorizontal,
  Search,
  Filter,
} from "lucide-react";
import { toast } from "react-toastify";

// ─── Share Modal ───────────────────────────────────────────────────
const ShareModal = ({ anime, onClose }) => {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/watch/${anime.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success("🔗 Link copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const platforms = [
    {
      name: "WhatsApp",
      color: "#25D366",
      bg: "rgba(37,211,102,0.1)",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
      href: `https://wa.me/?text=Watch ${anime.title} 🎌 ${url}`,
    },
    {
      name: "Instagram",
      color: "#E4405F",
      bg: "rgba(228,64,95,0.1)",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      href: `https://instagram.com`,
      onClick: () => {
        navigator.clipboard.writeText(url);
        toast.info("📋 Link copied — paste it in Instagram!");
      },
    },
    {
      name: "Facebook",
      color: "#1877F2",
      bg: "rgba(24,119,242,0.1)",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.994 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      name: "Twitter/X",
      color: "#1DA1F2",
      bg: "rgba(29,161,242,0.1)",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: `https://twitter.com/intent/tweet?text=Watch ${anime.title} 🎌&url=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <div className="wp-modal-overlay" onClick={onClose}>
      <div className="wp-share-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wp-modal-header">
          <h3>
            Share <span>{anime.title}</span>
          </h3>
          <button className="wp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="wp-share-platforms">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="wp-share-btn"
              style={{ "--platform-color": p.color, "--platform-bg": p.bg }}
              onClick={
                p.onClick
                  ? (e) => {
                      e.preventDefault();
                      p.onClick();
                    }
                  : undefined
              }
            >
              <span className="wp-share-icon" style={{ color: p.color }}>
                {p.icon}
              </span>
              <span>{p.name}</span>
            </a>
          ))}
        </div>

        <div className="wp-share-link">
          <input readOnly value={url} className="wp-link-input" />
          <button className="wp-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Link size={16} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Upload Modal ──────────────────────────────────────────────────
const UploadModal = ({ onClose, onUpload }) => {
  const [ytUrl, setYtUrl] = useState("");
  const [tab, setTab] = useState("youtube");

  const extractYtId = (url) => {
    const m = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    );
    return m ? m[1] : null;
  };

  const handleYt = () => {
    const id = extractYtId(ytUrl);
    if (id) {
      onUpload({ type: "youtube", id });
      onClose();
      toast.success("🎬 YouTube video loaded!");
    } else toast.error("Invalid YouTube URL");
  };

  return (
    <div className="wp-modal-overlay" onClick={onClose}>
      <div className="wp-upload-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wp-modal-header">
          <h3>
            Load <span>Video</span>
          </h3>
          <button className="wp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="wp-upload-tabs">
          {["youtube", "file"].map((t) => (
            <button
              key={t}
              className={`wp-utab ${tab === t ? "active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t === "youtube" ? "▶ YouTube" : "📁 Local File"}
            </button>
          ))}
        </div>

        {tab === "youtube" && (
          <div className="wp-upload-body">
            <p className="wp-upload-hint">Paste any YouTube video URL</p>
            <input
              className="wp-yt-input"
              placeholder="https://www.youtube.com/watch?v=..."
              value={ytUrl}
              onChange={(e) => setYtUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleYt()}
            />
            <button className="wp-load-btn" onClick={handleYt}>
              Load Video
            </button>
          </div>
        )}

        {tab === "file" && (
          <div className="wp-upload-body">
            <label className="wp-file-drop">
              <Upload size={32} />
              <p>Click to upload or drag & drop</p>
              <span>MP4, WebM, MKV supported</span>
              <input
                type="file"
                accept="video/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    onUpload({ type: "file", url: URL.createObjectURL(file) });
                    onClose();
                    toast.success("📁 Video loaded!");
                  }
                }}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Heart Burst Animation ─────────────────────────────────────────
const HeartBurst = ({ active }) => (
  <div className={`wp-heart-burst ${active ? "active" : ""}`}>
    {[...Array(8)].map((_, i) => (
      <div key={i} className="wp-heart-particle" style={{ "--i": i }}>
        ❤️
      </div>
    ))}
  </div>
);

// ─── Main WatchPage ────────────────────────────────────────────────
const WatchPage = ({ animeList = [] }) => {
  const { animeId } = useParams();
  const navigate = useNavigate();
  const anime = animeList.find((a) => a.id === parseInt(animeId));

  const [currentEpisode, setCurrentEpisode] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [activeTab, setActiveTab] = useState("episodes");
  const [showShare, setShowShare] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [videoSrc, setVideoSrc] = useState(null);
  const [epSearch, setEpSearch] = useState("");
  const [showAllEps, setShowAllEps] = useState(false);
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "AnimeNerd",
      avatar: "🦊",
      text: "Best episode ever!! The animation is insane 🔥",
      likes: 234,
      liked: false,
      time: "2h ago",
    },
    {
      id: 2,
      author: "MangaReader",
      avatar: "📚",
      text: "Loved the soundtrack! Hits different every time",
      likes: 156,
      liked: false,
      time: "4h ago",
    },
    {
      id: 3,
      author: "OtakuKing",
      avatar: "👑",
      text: "This arc is absolutely incredible. Peak anime fr",
      likes: 89,
      liked: false,
      time: "6h ago",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [showPlayOptions, setShowPlayOptions] = useState(false);
  const [quality, setQuality] = useState("1080p");
  const [speed, setSpeed] = useState("1x");
  const videoRef = useRef(null);

  // Init like count from anime data
  useEffect(() => {
    if (anime) setLikeCount(typeof anime.likes === "number" ? anime.likes : 0);
  }, [anime]);

  if (!anime) {
    return (
      <div className="wp-error">
        <div className="wp-error-inner">
          <span className="wp-error-icon">😶</span>
          <h2>Anime not found</h2>
          <p>This anime doesn't exist or was removed.</p>
          <button onClick={() => navigate("/")}>← Back to Home</button>
        </div>
      </div>
    );
  }

  const recommendedAnime = animeList.filter((a) => a.id !== anime.id);
  const filteredEps = [...Array(anime.episodes)]
    .map((_, i) => i + 1)
    .filter((n) => epSearch === "" || String(n).includes(epSearch));
  const displayedEps = showAllEps ? filteredEps : filteredEps.slice(0, 20);

  // ── Handlers ──
  const handleLike = () => {
    if (isDisliked) setIsDisliked(false);
    const next = !isLiked;
    setIsLiked(next);
    setLikeCount((c) => (next ? c + 1 : c - 1));
    toast.success(next ? "👍 Liked!" : "👍 Like removed");
  };

  const handleDislike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikeCount((c) => c - 1);
    }
    setIsDisliked((p) => !p);
  };

  const handleFavorite = () => {
    const next = !isFavorited;
    setIsFavorited(next);
    if (next) {
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 900);
      toast.success(`❤️ "${anime.title}" added to Favorites!`, {
        style: {
          background: "#1a0033",
          border: "1px solid #f43f5e",
          color: "#fda4af",
        },
      });
    } else {
      toast.info(`💔 Removed from Favorites`);
    }
  };

  const handleBookmark = () => {
    const next = !isBookmarked;
    setIsBookmarked(next);
    toast.success(
      next ? "🔖 Added to Watch Later!" : "🔖 Removed from Watch Later",
    );
  };

  const handleCommentLike = (id) => {
    setComments((cs) =>
      cs.map((c) =>
        c.id === id
          ? {
              ...c,
              liked: !c.liked,
              likes: c.liked ? c.likes - 1 : c.likes + 1,
            }
          : c,
      ),
    );
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments((cs) => [
      {
        id: Date.now(),
        author: "You",
        avatar: "😎",
        text: newComment,
        likes: 0,
        liked: false,
        time: "just now",
      },
      ...cs,
    ]);
    setNewComment("");
    toast.success("💬 Comment posted!");
  };

  const handleUpload = (src) => setVideoSrc(src);

  const fmtViews = (v) => {
    if (!v) return "0";
    if (typeof v === "string") return v;
    if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
    if (v >= 1000) return `${(v / 1000).toFixed(0)}K`;
    return String(v);
  };

  const ytId = "miiLadou1cw";
  // videoSrc?.type === "youtube" ? videoSrc.id : anime.trailer || null;

  return (
    <div className="wp-root">
      {/* ── Sticky Header ── */}
      <header className="wp-header">
        <button className="wp-back" onClick={() => navigate("/")}>
          <ChevronLeft size={18} /> Back
        </button>
        <div className="wp-header-title">
          <span className="wp-header-anime">{anime.title}</span>
          <span className="wp-header-ep">EP {currentEpisode}</span>
        </div>
        <div className="wp-header-actions">
          <button
            className={`wp-hbtn ${isBookmarked ? "active" : ""}`}
            onClick={handleBookmark}
            title="Watch Later"
          >
            <Bookmark size={18} />
          </button>
          <button
            className="wp-hbtn"
            onClick={() => setShowShare(true)}
            title="Share"
          >
            <Share2 size={18} />
          </button>
        </div>
      </header>

      {/* ── Main Layout ── */}
      <div className="wp-layout">
        {/* ══ LEFT: Video + Info ══ */}
        <main className="wp-main">
          {/* Video Player */}
          <div className="wp-player-wrap">
            <div className="wp-player">
              {videoSrc?.type === "file" ? (
                <video
                  ref={videoRef}
                  src={videoSrc.url}
                  controls
                  className="wp-video-el"
                />
              ) : ytId ? (
                <iframe
                  className="wp-yt-frame"
                  src={`https://www.youtube.com/embed/${ytId}?autoplay=0&rel=0&modestbranding=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={anime.title}
                />
              ) : (
                <div className="wp-placeholder">
                  <div
                    className="wp-placeholder-bg"
                    style={{ backgroundImage: `url(${anime.image})` }}
                  />
                  <div className="wp-placeholder-overlay" />
                  <div className="wp-placeholder-content">
                    <div className="wp-big-play">▶</div>
                    <p>
                      EP {currentEpisode} — {anime.title}
                    </p>
                    <button
                      className="wp-upload-trigger"
                      onClick={() => setShowUpload(true)}
                    >
                      <Upload size={16} /> Load Video
                    </button>
                  </div>
                </div>
              )}

              {/* Controls overlay (only for non-iframe) */}
              {!ytId && videoSrc?.type !== "file" && (
                <div className="wp-controls-overlay">
                  <div className="wp-controls-bar">
                    <div className="wp-ctrl-left">
                      <button className="wp-ctrl-btn">
                        <Play size={18} />
                      </button>
                      <button className="wp-ctrl-btn">
                        <Volume2 size={18} />
                      </button>
                    </div>
                    <div className="wp-ctrl-right">
                      <button
                        className="wp-ctrl-btn"
                        onClick={() => setShowPlayOptions((p) => !p)}
                      >
                        <Settings size={16} />
                      </button>
                      <button
                        className="wp-ctrl-btn"
                        onClick={() => setShowUpload(true)}
                      >
                        <Upload size={16} />
                      </button>
                      <button className="wp-ctrl-btn">
                        <Maximize2 size={16} />
                      </button>
                    </div>
                  </div>

                  {showPlayOptions && (
                    <div className="wp-options-panel">
                      <div className="wp-opt-group">
                        <p>Quality</p>
                        {["1080p", "720p", "480p"].map((q) => (
                          <button
                            key={q}
                            className={`wp-opt-btn ${quality === q ? "active" : ""}`}
                            onClick={() => setQuality(q)}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                      <div className="wp-opt-group">
                        <p>Speed</p>
                        {["0.75x", "1x", "1.25x", "1.5x", "2x"].map((s) => (
                          <button
                            key={s}
                            className={`wp-opt-btn ${speed === s ? "active" : ""}`}
                            onClick={() => setSpeed(s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Upload CTA when YouTube video playing */}
            {ytId && (
              <button
                className="wp-change-video"
                onClick={() => setShowUpload(true)}
              >
                <Upload size={14} /> Change Video
              </button>
            )}
          </div>

          {/* ── Action Bar ── */}
          <div className="wp-action-bar">
            <div className="wp-action-left">
              <div className="wp-like-group">
                <button
                  className={`wp-action-btn like ${isLiked ? "active" : ""}`}
                  onClick={handleLike}
                >
                  <ThumbsUp size={18} />
                  <span>{fmtViews(likeCount)}</span>
                </button>
                <div className="wp-divider" />
                <button
                  className={`wp-action-btn dislike ${isDisliked ? "active" : ""}`}
                  onClick={handleDislike}
                >
                  <ThumbsDown size={18} />
                </button>
              </div>

              <div className="wp-fav-wrap">
                <HeartBurst active={heartBurst} />
                <button
                  className={`wp-action-btn fav ${isFavorited ? "active" : ""}`}
                  onClick={handleFavorite}
                >
                  <Heart size={18} fill={isFavorited ? "#f43f5e" : "none"} />
                  <span>{isFavorited ? "Favorited" : "Favorite"}</span>
                </button>
              </div>

              <button
                className="wp-action-btn"
                onClick={() => setShowShare(true)}
              >
                <Share2 size={18} />
                <span>Share</span>
              </button>

              <button
                className={`wp-action-btn ${isBookmarked ? "active" : ""}`}
                onClick={handleBookmark}
              >
                <Bookmark size={18} />
                <span>Watch Later</span>
              </button>
            </div>

            <div className="wp-action-right">
              <button
                className="wp-action-btn"
                onClick={() => setShowUpload(true)}
              >
                <Upload size={16} />
                <span>Upload</span>
              </button>
            </div>
          </div>

          {/* ── Episode Title + Meta ── */}
          <div className="wp-ep-meta">
            <div className="wp-ep-meta-left">
              <h2 className="wp-ep-title">
                Episode {currentEpisode}: {anime.title}
              </h2>
              <div className="wp-ep-stats">
                <span>
                  <Eye size={13} /> {fmtViews(anime.views)} views
                </span>
                <span>
                  <Star size={13} /> {anime.rating}/10
                </span>
                <span>
                  <Clock size={13} /> {anime.studio}
                </span>
              </div>
            </div>
            <button
              className="wp-desc-toggle"
              onClick={() =>
                document.getElementById("wp-desc").classList.toggle("open")
              }
            >
              Description <ChevronDown size={14} />
            </button>
          </div>
          <div className="wp-desc" id="wp-desc">
            <p>{anime.description}</p>
            <div className="wp-desc-tags">
              {(anime.tags || []).map((t) => (
                <span key={t} className="wp-tag">
                  {t}
                </span>
              ))}
              <span className="wp-tag">{anime.genre}</span>
            </div>
          </div>

          {/* ── Anime Info Card ── */}
          <div className="wp-info-card">
            <img
              src={anime.image}
              alt={anime.title}
              className="wp-info-img"
              onError={(e) =>
                (e.target.src = `https://picsum.photos/120/170?random=${anime.id}`)
              }
            />
            <div className="wp-info-body">
              <h3 className="wp-info-title">{anime.title}</h3>
              {anime.titleJP && <p className="wp-info-jp">{anime.titleJP}</p>}
              <div className="wp-info-badges">
                <span
                  className={`wp-badge ${anime.completed ? "done" : "airing"}`}
                >
                  {anime.completed ? "✓ Completed" : "● Airing"}
                </span>
                <span className="wp-badge rating">⭐ {anime.rating}</span>
                <span className="wp-badge studio">{anime.studio}</span>
              </div>
              <div className="wp-info-grid">
                <div className="wp-info-item">
                  <span>Episodes</span>
                  <strong>{anime.episodes}</strong>
                </div>
                <div className="wp-info-item">
                  <span>Genre</span>
                  <strong>{anime.genre}</strong>
                </div>
                <div className="wp-info-item">
                  <span>Released</span>
                  <strong>{anime.releaseDate?.slice(0, 4)}</strong>
                </div>
                <div className="wp-info-item">
                  <span>Views</span>
                  <strong>{fmtViews(anime.views)}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* ── Comments Section ── */}
          <section className="wp-comments">
            <h3 className="wp-section-title">
              <MessageCircle size={16} /> Comments ({comments.length})
            </h3>
            <div className="wp-comment-input-row">
              <span className="wp-comment-avatar">😎</span>
              <input
                className="wp-comment-input"
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
              />
              <button className="wp-comment-post" onClick={handleAddComment}>
                Post
              </button>
            </div>
            <div className="wp-comment-list">
              {comments.map((c, i) => (
                <div
                  key={c.id}
                  className="wp-comment"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className="wp-comment-av">{c.avatar}</span>
                  <div className="wp-comment-body">
                    <div className="wp-comment-top">
                      <strong>{c.author}</strong>
                      <span className="wp-comment-time">{c.time}</span>
                    </div>
                    <p>{c.text}</p>
                    <button
                      className={`wp-comment-like ${c.liked ? "active" : ""}`}
                      onClick={() => handleCommentLike(c.id)}
                    >
                      <ThumbsUp size={13} /> {c.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── More Anime Panel ── */}
          <section className="wp-more-panel">
            <h3 className="wp-section-title">🎌 More Anime You'll Love</h3>
            <div className="wp-more-grid">
              {recommendedAnime.map((rec, i) => (
                <div
                  key={rec.id}
                  className="wp-more-card"
                  style={{ animationDelay: `${i * 80}ms` }}
                  onClick={() => {
                    navigate(`/watch/${rec.id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  <div className="wp-more-img-wrap">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      onError={(e) =>
                        (e.target.src = `https://picsum.photos/200/280?random=${rec.id}`)
                      }
                    />
                    <div className="wp-more-overlay">
                      <div className="wp-more-play">
                        <Play size={20} />
                      </div>
                    </div>
                    <span
                      className={`wp-more-status ${rec.completed ? "done" : "airing"}`}
                    >
                      {rec.completed ? "Done" : "Airing"}
                    </span>
                  </div>
                  <div className="wp-more-info">
                    <h4>{rec.title}</h4>
                    {rec.titleJP && <p className="wp-more-jp">{rec.titleJP}</p>}
                    <div className="wp-more-meta">
                      <span>⭐ {rec.rating}</span>
                      <span>{rec.episodes} eps</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* ══ RIGHT: Sidebar ══ */}
        <aside className="wp-sidebar">
          <div className="wp-sidebar-tabs">
            {["episodes", "related"].map((t) => (
              <button
                key={t}
                className={`wp-stab ${activeTab === t ? "active" : ""}`}
                onClick={() => setActiveTab(t)}
              >
                {t === "episodes" ? `Episodes` : "Related"}
              </button>
            ))}
          </div>

          {activeTab === "episodes" && (
            <div className="wp-ep-panel">
              <div className="wp-ep-search">
                <Search size={14} />
                <input
                  placeholder="Search episode..."
                  value={epSearch}
                  onChange={(e) => setEpSearch(e.target.value)}
                  className="wp-ep-search-input"
                />
              </div>
              <div className="wp-ep-list">
                {displayedEps.map((n) => (
                  <button
                    key={n}
                    className={`wp-ep-item ${currentEpisode === n ? "active" : ""}`}
                    onClick={() => setCurrentEpisode(n)}
                  >
                    <div className="wp-ep-thumb">
                      {currentEpisode === n ? (
                        <Play size={12} fill="white" />
                      ) : (
                        <span>{n}</span>
                      )}
                    </div>
                    <div className="wp-ep-text">
                      <strong>EP {n}</strong>
                      <span>Episode {n}</span>
                    </div>
                    {currentEpisode === n && (
                      <span className="wp-ep-now">Now</span>
                    )}
                  </button>
                ))}
                {filteredEps.length > 20 && (
                  <button
                    className="wp-ep-more"
                    onClick={() => setShowAllEps((p) => !p)}
                  >
                    {showAllEps ? (
                      <>
                        <ChevronUp size={14} /> Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown size={14} /> Show All {filteredEps.length}{" "}
                        episodes
                      </>
                    )}
                  </button>
                )}
                {filteredEps.length === 0 && (
                  <p className="wp-ep-empty">No episodes found</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "related" && (
            <div className="wp-related-list">
              {recommendedAnime.slice(0, 8).map((rec) => (
                <div
                  key={rec.id}
                  className="wp-related-item"
                  onClick={() => {
                    navigate(`/watch/${rec.id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  <img
                    src={rec.image}
                    alt={rec.title}
                    onError={(e) =>
                      (e.target.src = `https://picsum.photos/70/100?random=${rec.id}`)
                    }
                  />
                  <div className="wp-related-info">
                    <h4>{rec.title}</h4>
                    {rec.titleJP && (
                      <p className="wp-related-jp">{rec.titleJP}</p>
                    )}
                    <span>
                      ⭐ {rec.rating} · {rec.episodes} eps
                    </span>
                    <span
                      className={`wp-rel-badge ${rec.completed ? "done" : "airing"}`}
                    >
                      {rec.completed ? "Done" : "Airing"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* ── Modals ── */}
      {showShare && (
        <ShareModal anime={anime} onClose={() => setShowShare(false)} />
      )}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
};

export default WatchPage;
