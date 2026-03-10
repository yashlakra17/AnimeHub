import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit2,
  Upload,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  Lock,
  X,
  LogOut,
} from "lucide-react";
import "../styles/AdminPanel.css";

const AdminPanel = ({
  animeList=[],
  onAddAnime,
  onDeleteAnime,
  onUpdateAnime,
  onBackHome,
}) => {
  // ============ IMAGE HASH FUNCTION ============
  const calculateImageHash = async (file) => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  };

  // ============ AUTHENTICATION STATE ============
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminProfileImage, setAdminProfileImage] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(true);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [imageHashError, setImageHashError] = useState("");
  
  // Authorized image hash - Set this to your specific admin profile image hash
  const AUTHORIZED_IMAGE_HASH = "05becf52cf08f515"; 

  // Admin credentials (in production, this should be in a secure backend)
  const [registeredAdmins, setRegisteredAdmins] = useState([
    {
      id: 1,
      email: "admin@animehub.com",
      password: "admin123",
      profileImage: null,
      imageHash: AUTHORIZED_IMAGE_HASH,
      username: "Admin",
      createdAt: new Date().toLocaleDateString(),
    },
  ]);

  const [adminLoginForm, setAdminLoginForm] = useState({
    email: "",
    password: "",
    profileImage: null,
    profileImagePreview: null,
    imageFile: null,
  });

  const [adminSignupForm, setAdminSignupForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
    profileImagePreview: null,
    imageFile: null,
    showPassword: false,
    showConfirmPassword: false,
  });

  const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'
  const [isValidatingImage, setIsValidatingImage] = useState(false);

  // ============ ADMIN PANEL STATE ============
  const [activeTab, setActiveTab] = useState("list");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rating: 0,
    episodes: 0,
    genre: "",
    releaseDate: "",
    image: "",
  });
  const [episodes, setEpisodes] = useState([]);
  const [newEpisode, setNewEpisode] = useState({
    number: "",
    title: "",
    duration: "",
    file: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // ============ ADMIN AUTHENTICATION HANDLERS ============
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleAdminLoginChange = (e) => {
    const { name, value } = e.target;
    setAdminLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
    setAuthError("");
  };

  const handleAdminSignupChange = (e) => {
    const { name, value } = e.target;
    setAdminSignupForm(prev => ({
      ...prev,
      [name]: value
    }));
    setAuthError("");
  };

  const handleLoginProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsValidatingImage(true);
      setImageHashError("");
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const preview = reader.result;
        
        // Calculate hash of uploaded image
        const uploadedHash = await calculateImageHash(file);
        
        setAdminLoginForm(prev => ({
          ...prev,
          profileImagePreview: preview,
          profileImage: file,
          imageFile: file,
        }));
        
        // Check if image hash matches authorized hash
        if (uploadedHash === AUTHORIZED_IMAGE_HASH) {
          setImageHashError("✓ Authorized image detected!");
        } else {
          setImageHashError("✗ This image is not authorized. Please upload the correct admin profile image.");
        }
        
        setIsValidatingImage(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignupProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const preview = reader.result;
        const uploadedHash = await calculateImageHash(file);
        
        setAdminSignupForm(prev => ({
          ...prev,
          profileImagePreview: preview,
          profileImage: file,
          imageFile: file,
        }));
        
        // For signup, show the hash so admin can register this image
        setImageHashError(`Image Hash: ${uploadedHash.substring(0, 16)}... (Save this for future logins)`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    if (!adminLoginForm.email || !adminLoginForm.password) {
      setAuthError("Email and password are required");
      return;
    }

    if (!adminLoginForm.profileImage || !adminLoginForm.imageFile) {
      setAuthError("Profile image is required");
      return;
    }

    // Calculate hash of uploaded image
    setIsValidatingImage(true);
    const uploadedHash = await calculateImageHash(adminLoginForm.imageFile);
    setIsValidatingImage(false);

    const admin = registeredAdmins.find(
      a => a.email === adminLoginForm.email && a.password === adminLoginForm.password
    );

    if (!admin) {
      setAuthError("Invalid email or password");
      return;
    }

    // Verify image hash matches
    if (uploadedHash !== admin.imageHash) {
      setAuthError("❌ Image verification failed! This is not the authorized admin profile image.");
      return;
    }

    setAdminProfileImage(adminLoginForm.profileImagePreview);
    setIsAdminAuthenticated(true);
    setAuthSuccess("✓ Admin login successful!");
    setTimeout(() => {
      setShowAuthModal(false);
      setAdminLoginForm({
        email: "",
        password: "",
        profileImage: null,
        profileImagePreview: null,
        imageFile: null,
      });
    }, 500);
  };

  const handleAdminSignup = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    if (!adminSignupForm.email || !adminSignupForm.password) {
      setAuthError("Email and password are required");
      return;
    }

    if (!validateEmail(adminSignupForm.email)) {
      setAuthError("Please enter a valid email");
      return;
    }

    if (adminSignupForm.password.length < 6) {
      setAuthError("Password must be at least 6 characters");
      return;
    }

    if (adminSignupForm.password !== adminSignupForm.confirmPassword) {
      setAuthError("Passwords do not match");
      return;
    }

    if (!adminSignupForm.profileImage || !adminSignupForm.imageFile) {
      setAuthError("Profile image is required");
      return;
    }

    if (registeredAdmins.some(a => a.email === adminSignupForm.email)) {
      setAuthError("Email already registered as admin");
      return;
    }

    setIsValidatingImage(true);
    const imageHash = await calculateImageHash(adminSignupForm.imageFile);
    setIsValidatingImage(false);

    const newAdmin = {
      id: Date.now(),
      email: adminSignupForm.email,
      password: adminSignupForm.password,
      profileImage: adminSignupForm.profileImagePreview,
      imageHash: imageHash,
      username: adminSignupForm.email.split("@")[0],
      createdAt: new Date().toLocaleDateString(),
    };

    setRegisteredAdmins([...registeredAdmins, newAdmin]);
    setAuthSuccess("✓ Admin account created! You can now login with this image.");
    setTimeout(() => {
      setAuthMode("login");
      setAdminSignupForm({
        email: "",
        password: "",
        confirmPassword: "",
        profileImage: null,
        profileImagePreview: null,
        imageFile: null,
        showPassword: false,
        showConfirmPassword: false,
      });
      setImageHashError("");
    }, 1500);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminProfileImage(null);
    setShowAuthModal(true);
    setAdminLoginForm({
      email: "",
      password: "",
      profileImage: null,
      profileImagePreview: null,
      imageFile: null,
    });
    setAuthMode("login");
  };

  // ============ ADMIN PANEL HANDLERS ============
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "rating" || name === "episodes"
          ? parseFloat(value) || 0
          : value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEpisodeChange = (e) => {
    const { name, value } = e.target;
    setNewEpisode({
      ...newEpisode,
      [name]: value,
    });
  };

  const handleEpisodeFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewEpisode({
        ...newEpisode,
        file: file.name,
      });
    }
  };

  const addEpisode = () => {
    if (newEpisode.number && newEpisode.title && newEpisode.file) {
      setEpisodes([...episodes, { ...newEpisode, id: Date.now() }]);
      setNewEpisode({
        number: "",
        title: "",
        duration: "",
        file: "",
      });
      showSuccess("Episode added successfully!");
    } else {
      alert("Please fill all episode fields");
    }
  };

  const removeEpisode = (episodeId) => {
    setEpisodes(episodes.filter((ep) => ep.id !== episodeId));
  };

  const handleAddAnime = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.image) {
      alert("Please fill all required fields");
      return;
    }

    const newAnime = {
      ...formData,
      episodes: episodes.length || formData.episodes,
      episodeList: episodes,
    };

    onAddAnime(newAnime);
    showSuccess("Anime added successfully!");
    resetForm();
    setActiveTab("list");
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      rating: 0,
      episodes: 0,
      genre: "",
      releaseDate: "",
      image: "",
    });
    setEpisodes([]);
    setImagePreview("");
    setEditingId(null);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleDeleteAnime = (animeId) => {
    if (window.confirm("Are you sure you want to delete this anime?")) {
      onDeleteAnime(animeId);
      showSuccess("Anime deleted successfully!");
    }
  };

  // ============ RENDER AUTHENTICATION MODAL ============
  if (!isAdminAuthenticated) {
    return (
      <div className="admin-auth-overlay">
        <div className="admin-auth-container">
          <div className="admin-auth-left">
            <div className="admin-auth-header">
              <div className="admin-auth-logo">
                <div className="auth-logo-icon">A</div>
                <span>AnimeHub Admin</span>
              </div>
              <p className="admin-auth-subtitle">
                {authMode === "login" ? "🔐 Secure Admin Login" : "✨ Register Admin"}
              </p>
            </div>

            <form
              onSubmit={authMode === "login" ? handleAdminLogin : handleAdminSignup}
              className="admin-auth-form"
            >
              {authError && (
                <div className="admin-auth-error">
                  <AlertCircle size={18} />
                  <p>{authError}</p>
                </div>
              )}
              {authSuccess && (
                <div className="admin-auth-success">
                  <p>✓ {authSuccess}</p>
                </div>
              )}

            {authMode === "login" && (
              <div className="admin-form-group">
                <label className="admin-form-label">
                  <Mail size={18} /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="admin@example.com"
                  value={adminLoginForm.email}
                  onChange={handleAdminLoginChange}
                  className="admin-form-input"
                  required
                />
              </div>
            )}

            {authMode === "signup" && (
              <div className="admin-form-group">
                <label className="admin-form-label">
                  <Mail size={18} /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="admin@example.com"
                  value={adminSignupForm.email}
                  onChange={handleAdminSignupChange}
                  className="admin-form-input"
                  required
                />
              </div>
            )}

            {authMode === "login" && (
              <div className="admin-form-group">
                <label className="admin-form-label">
                  <Lock size={18} /> Password
                </label>
                <div className="admin-password-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={adminLoginForm.password}
                    onChange={handleAdminLoginChange}
                    className="admin-form-input"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="admin-password-toggle"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {authMode === "signup" && (
              <>
                <div className="admin-form-group">
                  <label className="admin-form-label">
                    <Lock size={18} /> Password
                  </label>
                  <div className="admin-password-container">
                    <input
                      type={adminSignupForm.showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      value={adminSignupForm.password}
                      onChange={handleAdminSignupChange}
                      className="admin-form-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setAdminSignupForm(prev => ({
                          ...prev,
                          showPassword: !prev.showPassword,
                        }))
                      }
                      className="admin-password-toggle"
                    >
                      {adminSignupForm.showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">
                    <Lock size={18} /> Confirm Password
                  </label>
                  <div className="admin-password-container">
                    <input
                      type={adminSignupForm.showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="••••••••"
                      value={adminSignupForm.confirmPassword}
                      onChange={handleAdminSignupChange}
                      className="admin-form-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setAdminSignupForm(prev => ({
                          ...prev,
                          showConfirmPassword: !prev.showConfirmPassword,
                        }))
                      }
                      className="admin-password-toggle"
                    >
                      {adminSignupForm.showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}

            <button type="submit" className="admin-auth-submit-btn" disabled={isValidatingImage}>
              {isValidatingImage 
                ? "🔄 Verifying..." 
                : authMode === "login" 
                  ? "🔓 Login as Admin" 
                  : "✨ Create Admin Account"}
            </button>

            <div className="admin-auth-footer">
              <p className="admin-auth-toggle-text">
                {authMode === "login"
                  ? "Don't have an admin account?"
                  : "Already have an admin account?"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login");
                  setAuthError("");
                  setAuthSuccess("");
                  setImageHashError("");
                  setAdminLoginForm({
                    email: "",
                    password: "",
                    profileImage: null,
                    profileImagePreview: null,
                    imageFile: null,
                  });
                  setAdminSignupForm({
                    email: "",
                    password: "",
                    confirmPassword: "",
                    profileImage: null,
                    profileImagePreview: null,
                    imageFile: null,
                    showPassword: false,
                    showConfirmPassword: false,
                  });
                }}
                className="admin-auth-toggle-btn"
              >
                {authMode === "login" ? "Register Now" : "Login Here"}
              </button>
            </div>
            </form>

            {/* Profile Image Upload - REQUIRED AND MUST MATCH */}
            <div className="admin-auth-right">
              <div className="admin-form-group">
                <label className="admin-form-label">
                  <Upload size={18} /> 
                  📸 Admin Profile Image
                </label>
                <div className="admin-image-upload-area">
                  <input
                    type="file"
                    id="admin-profile-image"
                    accept="image/*"
                    onChange={
                      authMode === "login"
                        ? handleLoginProfileImageUpload
                        : handleSignupProfileImageUpload
                    }
                    className="admin-file-input"
                    required
                    disabled={isValidatingImage}
                  />
                  <label htmlFor="admin-profile-image" className="admin-upload-label">
                    <Upload size={32} />
                    <p>{isValidatingImage ? "🔄 Verifying image..." : "Click to upload profile image"}</p>
                    <p className="admin-upload-hint">PNG, JPG up to 5MB</p>
                  </label>
                </div>

                {/* Image Hash Status */}
                {imageHashError && (
                  <div className={`admin-image-hash-status ${imageHashError.includes("✓") ? "success" : imageHashError.includes("Image Hash") ? "info" : "error"}`}>
                    {imageHashError}
                  </div>
                )}

                {/* Profile Image Preview */}
                {(authMode === "login" ? adminLoginForm.profileImagePreview : adminSignupForm.profileImagePreview) && (
                  <div className="admin-profile-preview">
                    <img
                      src={
                        authMode === "login"
                          ? adminLoginForm.profileImagePreview
                          : adminSignupForm.profileImagePreview
                      }
                      alt="Admin Profile Preview"
                    />
                    <p>Profile Image Preview</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="admin-auth-info">
            <p className="admin-info-title">📝 How to Get Started:</p>
            <p className="admin-info-text">1️⃣ Enter your email and password</p>
            <p className="admin-info-text">2️⃣ Upload your unique image - this becomes your security key</p>
            <p className="admin-info-text">3️⃣ Use the same image to login next time</p>
            <p className="admin-info-text">4️⃣ Only that specific image will unlock the panel</p>
            <div className="admin-info-demo">
              <p className="admin-info-demo-title">🔒 Demo Credentials:</p>
              <p className="admin-info-text">Email: <strong>admin@animehub.com</strong></p>
              <p className="admin-info-text">Password: <strong>admin123</strong></p>
              <p className="admin-info-hint">⚠️ You MUST upload the original authorized image to login</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============ RENDER ADMIN PANEL (AUTHENTICATED) ============
  return (
    <div className="admin-panel">
      {/* ============ ADMIN NAVBAR ============ */}
      <nav className="admin-navbar">
        <div className="admin-navbar-container">
          <div className="admin-navbar-left">
            <button
              className="back-btn"
              onClick={onBackHome}
              title="Go back to home"
            >
              <ArrowLeft size={24} />
              <span>Back to Home</span>
            </button>
            <h1 className="admin-title">AnimeHub Admin Panel</h1>
          </div>
          <div className="admin-stats">
            <div className="stat-item">
              <span className="stat-label">Total Anime:</span>
             <span className="stat-value">{animeList?.length || 0}</span>
            </div>
            
            {/* Admin Profile Section */}
            <div className="admin-profile-section">
              {adminProfileImage && (
                <img src={adminProfileImage} alt="Admin" className="admin-navbar-image" />
              )}
              <button
                className="admin-logout-btn"
                onClick={handleAdminLogout}
                title="Logout"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ============ SUCCESS MESSAGE ============ */}
      {successMessage && (
        <div className="success-message animate-slideDown">
          <div className="success-icon">✓</div>
          <p>{successMessage}</p>
        </div>
      )}

      {/* ============ TAB NAVIGATION ============ */}
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === "list" ? "active" : ""}`}
          onClick={() => setActiveTab("list")}
        >
          Manage Anime
        </button>
        <button
          className={`tab-button ${activeTab === "add" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("add");
            resetForm();
          }}
        >
          <Plus size={20} />
          Add New Anime
        </button>
      </div>

      {/* ============ MAIN CONTENT ============ */}
      <div className="admin-content">
        {/* ============ MANAGE ANIME TAB ============ */}
        {activeTab === "list" && (
          <section className="admin-section">
            <h2 className="section-title">Anime Management</h2>

           {!animeList || animeList.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📺</div>
                <p>No anime in database yet</p>
                <button
                  className="btn-primary"
                  onClick={() => setActiveTab("add")}
                >
                  <Plus size={20} />
                  Add First Anime
                </button>
              </div>
            ) : (
              <div className="anime-table-wrapper">
                <table className="anime-table">
                  <thead>
                    <tr>
                      <th>Anime Title</th>
                      <th>Genre</th>
                      <th>Episodes</th>
                      <th>Rating</th>
                      <th>Release Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {animeList.map((anime) => (
                      <tr key={anime.id} className="anime-row animate-fadeIn">
                        <td className="title-cell">
                          <div className="title-content">
                            <img
                              src={anime.image}
                              alt={anime.title}
                              className="anime-thumbnail"
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/50x70?text=Anime";
                              }}
                            />
                            <div>
                              <p className="anime-cell-title">{anime.title}</p>
                              <p className="anime-cell-desc">
                                {anime.description?.substring(0, 30)}...
                              </p>
                            </div>
                          </div>
                        </td>
                        <td>{anime.genre || "N/A"}</td>
                        <td>{anime.episodes}</td>
                        <td>
                          <span className="rating-badge">
                            {anime.rating}/10
                          </span>
                        </td>
                        <td>{anime.releaseDate || "N/A"}</td>
                        <td className="actions-cell">
                          <button
                            className="btn-icon edit-btn"
                            title="Edit anime"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            className="btn-icon delete-btn"
                            onClick={() => handleDeleteAnime(anime.id)}
                            title="Delete anime"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* ============ ADD ANIME TAB ============ */}
        {activeTab === "add" && (
          <section className="admin-section">
            <h2 className="section-title">Add New Anime</h2>

            <form className="anime-form" onSubmit={handleAddAnime}>
              {/* ============ BASIC INFO ============ */}
              <div className="form-group-section">
                <h3 className="form-section-title">Basic Information</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Anime Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleFormChange}
                      className="form-input"
                      placeholder="Enter anime title"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Rating *</label>
                    <input
                      type="number"
                      name="rating"
                      value={formData.rating}
                      onChange={handleFormChange}
                      className="form-input"
                      placeholder="0-10"
                      min="0"
                      max="10"
                      step="0.1"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Genre</label>
                    <input
                      type="text"
                      name="genre"
                      value={formData.genre}
                      onChange={handleFormChange}
                      className="form-input"
                      placeholder="e.g., Action, Adventure, Comedy"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Release Date</label>
                    <input
                      type="date"
                      name="releaseDate"
                      value={formData.releaseDate}
                      onChange={handleFormChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    className="form-textarea"
                    placeholder="Enter anime description"
                    rows="5"
                    required
                  ></textarea>
                </div>
              </div>

              {/* ============ IMAGE UPLOAD ============ */}
              <div className="form-group-section">
                <h3 className="form-section-title">Anime Image</h3>

                <div className="image-upload-section">
                  <div className="image-upload-area">
                    <input
                      type="file"
                      id="image-upload"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="file-input"
                    />
                    <label
                      htmlFor="image-upload"
                      className="image-upload-label"
                    >
                      <Upload size={32} />
                      <p>Drag and drop image here</p>
                      <p className="upload-hint">or click to browse</p>
                    </label>
                  </div>

                  {imagePreview && (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                      <p className="preview-label">Image Preview</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ============ EPISODE MANAGEMENT ============ */}
              <div className="form-group-section">
                <h3 className="form-section-title">Episodes Management</h3>

                <div className="episode-input-group">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Episode Number</label>
                      <input
                        type="number"
                        name="number"
                        value={newEpisode.number}
                        onChange={handleEpisodeChange}
                        className="form-input"
                        placeholder="1"
                        min="1"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Episode Title</label>
                      <input
                        type="text"
                        name="title"
                        value={newEpisode.title}
                        onChange={handleEpisodeChange}
                        className="form-input"
                        placeholder="Episode title"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Duration (minutes)</label>
                      <input
                        type="number"
                        name="duration"
                        value={newEpisode.duration}
                        onChange={handleEpisodeChange}
                        className="form-input"
                        placeholder="24"
                        min="1"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Upload Episode File</label>
                      <input
                        type="file"
                        onChange={handleEpisodeFileUpload}
                        className="form-input"
                        accept="video/*"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={addEpisode}
                    className="btn-secondary"
                  >
                    <Plus size={18} />
                    Add Episode
                  </button>
                </div>

                {/* Episodes List */}
                {episodes.length > 0 && (
                  <div className="episodes-list">
                    <h4 className="episodes-title">
                      Added Episodes ({episodes.length})
                    </h4>
                    {episodes.map((episode) => (
                      <div
                        key={episode.id}
                        className="episode-card animate-slideUp"
                      >
                        <div className="episode-info">
                          <div className="episode-number">
                            EP {episode.number}
                          </div>
                          <div className="episode-details">
                            <p className="episode-title">{episode.title}</p>
                            <p className="episode-meta">
                              {episode.duration} min • {episode.file}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeEpisode(episode.id)}
                          className="btn-icon delete-btn"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* ============ FORM ACTIONS ============ */}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    resetForm();
                    setActiveTab("list");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Plus size={20} />
                  Add Anime
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;