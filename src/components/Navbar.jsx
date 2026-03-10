import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Settings,
  LogOut,
  Eye,
  EyeOff,
  X,
  Mail,
  Lock,
  User,
  Sun,
  Moon,
  Globe,
  Bell,
  ChevronDown,
  Camera,
  Home,
  Bookmark,
  History,
  Heart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/Navbar.css";
// Anime data for search (replace with your actual data source / props)
const ANIME_DATA = [
  {
    id: 1,
    titleEn: "Jujutsu Kaisen",
    titleJp: "呪術廻戦",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
  },
  {
    id: 2,
    titleEn: "Demon Slayer",
    titleJp: "鬼滅の刃",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
  },
  {
    id: 3,
    titleEn: "Attack on Titan",
    titleJp: "進撃の巨人",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
  },
  {
    id: 4,
    titleEn: "My Hero Academia",
    titleJp: "僕のヒーローアカデミア",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
  },
  {
    id: 5,
    titleEn: "One Piece",
    titleJp: "ワンピース",
    genre: "Adventure",
    image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
  },
  {
    id: 6,
    titleEn: "Death Note",
    titleJp: "デスノート",
    genre: "Thriller",
    image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
  },
  {
    id: 7,
    titleEn: "Naruto Shippuden",
    titleJp: "ナルト 疾風伝",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/1565/111305.jpg",
  },
  {
    id: 8,
    titleEn: "Fullmetal Alchemist",
    titleJp: "鋼の錬金術師",
    genre: "Adventure",
    image: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg",
  },
  {
    id: 9,
    titleEn: "Spy x Family",
    titleJp: "スパイファミリー",
    genre: "Comedy",
    image: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg",
  },
  {
    id: 10,
    titleEn: "Tokyo Revengers",
    titleJp: "東京卍リベンジャーズ",
    genre: "Action",
    image: "https://cdn.myanimelist.net/images/anime/1839/110222.jpg",
  },
];

const Navbar = ({
  isAuthenticated,
  currentUser,
  onLogout,
  onNavigateAdmin,
  onNavigateCommunity,
}) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState("en"); // 'en' or 'jp'
  const [userAvatar, setUserAvatar] = useState(null);
  const [authFormData, setAuthFormData] = useState({
    email: "",
    password: "",
    username: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);

  // Dark/light mode toggle on body
  useEffect(() => {
    document.body.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchActive(false);
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Live search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = ANIME_DATA.filter(
      (a) =>
        a.titleEn.toLowerCase().includes(q) ||
        a.titleJp.includes(searchQuery) ||
        a.genre.toLowerCase().includes(q),
    ).slice(0, 6);
    setSearchResults(results);
  }, [searchQuery]);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleAuthInputChange = (e) => {
    const { name, value } = e.target;
    setAuthFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!authFormData.username.trim()) {
      toast.error("Username is required");
      return;
    }
    if (authFormData.username.length < 3) {
      toast.error("Username must be at least 3 characters");
      return;
    }
    if (!validateEmail(authFormData.email)) {
      toast.error("Please enter a valid email");
      return;
    }
    if (authFormData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (authFormData.password !== authFormData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    const newUser = {
      id: Date.now(),
      username: authFormData.username,
      email: authFormData.email,
      password: authFormData.password,
      avatar: authFormData.username[0].toUpperCase(),
      createdAt: new Date().toLocaleDateString(),
    };
    setRegisteredUsers((prev) => [...prev, newUser]);
    toast.success("Account created! Please sign in.");
    setAuthMode("login");
    setAuthFormData({
      email: "",
      password: "",
      username: "",
      confirmPassword: "",
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!authFormData.email || !authFormData.password) {
      toast.error("Email and password are required");
      return;
    }
    const user = registeredUsers.find(
      (u) =>
        u.email === authFormData.email && u.password === authFormData.password,
    );
    if (user) {
      setLoggedInUser(user);
      toast.success(`Welcome back, ${user.username}! 🎉`);
      setShowAuthModal(false);
      setAuthFormData({
        email: "",
        password: "",
        username: "",
        confirmPassword: "",
      });
    } else {
      toast.error("Invalid email or password");
    }
  };

  const handleLogoutClick = () => {
    setLoggedInUser(null);
    setUserAvatar(null);
    setProfileOpen(false);
    if (onLogout) onLogout();
    toast.info("Logged out successfully");
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setUserAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  const activeUser = loggedInUser || currentUser;
  const isLoggedIn = !!activeUser;

  return (
    <>
      <nav className="nb-root" data-theme={darkMode ? "dark" : "light"}>
        <div className="nb-inner">
          {/* LOGO */}
          <div className="nb-logo" onClick={() => navigate("/")}>
            <div className="nb-logo-icon">
              <span>A</span>
              <div className="nb-logo-ring" />
            </div>
            <span className="nb-logo-text">
              Anime<em>Hub</em>
            </span>
          </div>

          {/* SEARCH */}
          <div className="nb-search-wrap" ref={searchRef}>
            <div className={`nb-search-box ${searchActive ? "active" : ""}`}>
              <Search size={16} className="nb-search-icon" />
              <input
                type="text"
                placeholder="Search anime in English or 日本語..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchActive(true)}
                className="nb-search-input"
              />
              {searchQuery && (
                <button
                  className="nb-search-clear"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Search Results Dropdown */}
            {searchActive && searchResults.length > 0 && (
              <div className="nb-search-results">
                {searchResults.map((anime) => (
                  <div
                    key={anime.id}
                    className="nb-search-item"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                      setSearchActive(false);
                    }}
                  >
                    <img
                      src={anime.image}
                      alt={anime.titleEn}
                      className="nb-search-thumb"
                      onError={(e) =>
                        (e.target.src = `https://picsum.photos/40/56?random=${anime.id}`)
                      }
                    />
                    <div className="nb-search-info">
                      <span className="nb-search-en">{anime.titleEn}</span>
                      <span className="nb-search-jp">{anime.titleJp}</span>
                      <span className="nb-search-genre">{anime.genre}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {searchActive && searchQuery && searchResults.length === 0 && (
              <div className="nb-search-results">
                <div className="nb-search-empty">
                  No anime found for "{searchQuery}"
                </div>
              </div>
            )}
          </div>

          {/* NAV LINKS */}
          <div className="nb-links">
            <button className="nb-link" onClick={() => navigate("/")}>
              <Home size={15} />
              Home
            </button>
            <button className="nb-link" onClick={onNavigateCommunity}>
              <Globe size={15} />
              Community
            </button>
            <button className="nb-link">
              <Bell size={15} />
              News
            </button>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="nb-actions">
            {/* Dark/Light Toggle */}
            <button
              className="nb-icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              title="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Toggle */}
            <button
              className={`nb-lang-btn ${language === "jp" ? "jp-active" : ""}`}
              onClick={() => setLanguage((l) => (l === "en" ? "jp" : "en"))}
            >
              <span className={language === "en" ? "lang-active" : ""}>EN</span>
              <span className="lang-sep">|</span>
              <span className={language === "jp" ? "lang-active" : ""}>JP</span>
            </button>

            {/* Profile / Auth */}
            {isLoggedIn ? (
              <div className="nb-profile-wrap" ref={profileRef}>
                <button
                  className="nb-avatar-btn"
                  onClick={() => setProfileOpen((p) => !p)}
                >
                  {userAvatar ? (
                    <img
                      src={userAvatar}
                      alt="avatar"
                      className="nb-avatar-img"
                    />
                  ) : (
                    <div className="nb-avatar-text">
                      {activeUser?.username?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <ChevronDown
                    size={12}
                    className={`nb-chevron ${profileOpen ? "open" : ""}`}
                  />
                </button>

                {profileOpen && (
                  <div className="nb-dropdown">
                    {/* Profile Header */}
                    <div className="nb-drop-header">
                      <div
                        className="nb-drop-avatar-wrap"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {userAvatar ? (
                          <img
                            src={userAvatar}
                            alt="avatar"
                            className="nb-drop-avatar-img"
                          />
                        ) : (
                          <div className="nb-drop-avatar-text">
                            {activeUser?.username?.[0]?.toUpperCase()}
                          </div>
                        )}
                        <div className="nb-drop-avatar-overlay">
                          <Camera size={16} />
                          Change
                        </div>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={handleAvatarUpload}
                      />
                      <div className="nb-drop-user">
                        <span className="nb-drop-name">
                          {activeUser?.username}
                        </span>
                        <span className="nb-drop-email">
                          {activeUser?.email}
                        </span>
                      </div>
                    </div>

                    <div className="nb-drop-divider" />

                    {/* Theme Toggle in dropdown */}
                    <div className="nb-drop-setting">
                      <div className="nb-drop-setting-label">
                        <Sun size={15} />
                        Theme
                      </div>
                      <button
                        className="nb-toggle"
                        onClick={() => setDarkMode((d) => !d)}
                      >
                        <span
                          className={`nb-toggle-track ${darkMode ? "dark" : "light"}`}
                        >
                          <span className="nb-toggle-thumb" />
                        </span>
                        <span>{darkMode ? "Dark" : "Light"}</span>
                      </button>
                    </div>

                    {/* Language Toggle in dropdown */}
                    <div className="nb-drop-setting">
                      <div className="nb-drop-setting-label">
                        <Globe size={15} />
                        Titles
                      </div>
                      <div className="nb-lang-pills">
                        <button
                          className={`nb-pill ${language === "en" ? "active" : ""}`}
                          onClick={() => setLanguage("en")}
                        >
                          English
                        </button>
                        <button
                          className={`nb-pill ${language === "jp" ? "active" : ""}`}
                          onClick={() => setLanguage("jp")}
                        >
                          日本語
                        </button>
                      </div>
                    </div>

                    <div className="nb-drop-divider" />

                    <button className="nb-drop-item">
                      <Bookmark size={15} />
                      My Favorites
                    </button>
                    <button className="nb-drop-item">
                      <History size={15} />
                      Watch History
                    </button>
                    <button className="nb-drop-item">
                      <Heart size={15} />
                      My List
                    </button>
                    <button className="nb-drop-item">
                      <Settings size={15} />
                      Settings
                    </button>

                    {/* Admin Panel  */}
                    <button
                      className="nb-drop-item"
                      onClick={() => {
                        setProfileOpen(false);
                        onNavigateAdmin && onNavigateAdmin();
                      }}
                    >
                      <Settings size={15} />
                      Admin Panel
                    </button>

                    <div className="nb-drop-divider" />
                    <button
                      className="nb-drop-item logout"
                      onClick={handleLogoutClick}
                    >
                      <LogOut size={15} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="nb-signin-btn"
                onClick={() => {
                  setAuthMode("login");
                  setShowAuthModal(true);
                }}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div
          className="nb-modal-overlay"
          onClick={(e) =>
            e.target === e.currentTarget && setShowAuthModal(false)
          }
        >
          <div className="nb-modal">
            <button
              className="nb-modal-close"
              onClick={() => setShowAuthModal(false)}
            >
              <X size={20} />
            </button>

            <div className="nb-modal-brand">
              <div className="nb-modal-logo">A</div>
              <h2>
                {authMode === "login" ? "👋 Welcome Back" : "✨ Join AnimeHub"}
              </h2>
              <p>
                {authMode === "login"
                  ? "Sign in to your anime paradise"
                  : "Join our anime community today"}
              </p>
            </div>

            <form
              onSubmit={authMode === "login" ? handleLogin : handleSignUp}
              className="nb-form"
            >
              {authMode === "signup" && (
                <div className="nb-field">
                  <label>
                    <User size={15} />
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Choose a username"
                    value={authFormData.username}
                    onChange={handleAuthInputChange}
                    required
                  />
                </div>
              )}
              <div className="nb-field">
                <label>
                  <Mail size={15} />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={authFormData.email}
                  onChange={handleAuthInputChange}
                  required
                />
              </div>
              <div className="nb-field">
                <label>
                  <Lock size={15} />
                  Password
                </label>
                <div className="nb-password-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={authFormData.password}
                    onChange={handleAuthInputChange}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              {authMode === "signup" && (
                <div className="nb-field">
                  <label>
                    <Lock size={15} />
                    Confirm Password
                  </label>
                  <div className="nb-password-wrap">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="••••••••"
                      value={authFormData.confirmPassword}
                      onChange={handleAuthInputChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((p) => !p)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>
              )}
              <button type="submit" className="nb-submit">
                {authMode === "login" ? "🔓 Sign In" : "✨ Create Account"}
              </button>
            </form>

            <div className="nb-modal-footer">
              <span>
                {authMode === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </span>
              <button
                onClick={() => {
                  setAuthMode((m) => (m === "login" ? "signup" : "login"));
                  setAuthFormData({
                    email: "",
                    password: "",
                    username: "",
                    confirmPassword: "",
                  });
                }}
              >
                {authMode === "login" ? "Sign Up" : "Sign In"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Export language context helper for use in other components
export const useLanguage = () => {
  const [language, setLanguage] = useState("en");
  return { language, setLanguage };
};

export default Navbar;
