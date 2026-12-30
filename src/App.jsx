import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import MapView from "./components/MapView";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

const STORAGE_KEY = "letters_social_posts_v1";
const TOPICS = ["Tất cả", "React", "JavaScript", "UI/UX", "Chia sẻ học tập"];

const TOPIC_META = {
  React: { short: "Re", bg: "linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)" },
  JavaScript: { short: "JS", bg: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)" },
  "UI/UX": { short: "UX", bg: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)" },
  "Chia sẻ học tập": { short: "CS", bg: "linear-gradient(135deg, #0d9488 0%, #0284c7 100%)" },
};

const STORY_GRADIENTS = [
  "linear-gradient(160deg, #1e3a5f 0%, #3b82a6 52%, #0f172a 100%)",
  "linear-gradient(160deg, #7c2d12 0%, #d97706 50%, #27150a 100%)",
  "linear-gradient(160deg, #0f4c5c 0%, #2ec4b6 55%, #0b2530 100%)",
  "linear-gradient(160deg, #4c1d95 0%, #8b5cf6 52%, #1e1b4b 100%)",
  "linear-gradient(160deg, #334155 0%, #94a3b8 55%, #1e293b 100%)",
  "linear-gradient(160deg, #831843 0%, #f472b6 50%, #3b0764 100%)",
  "linear-gradient(160deg, #1e40af 0%, #f59e0b 55%, #0f172a 100%)",
];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarBg(name) {
  const palette = ["#5b46c7", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#6366f1"];
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return palette[sum % palette.length];
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Hàm dùng chung để xử lý toggle Thích / Không thích cho cả bài viết và bình luận
function applyReaction(item, type) {
  const current = item.userReaction;
  let likes = item.likes;
  let dislikes = item.dislikes;

  if (current === type) {
    if (type === "like") likes = Math.max(0, likes - 1);
    else dislikes = Math.max(0, dislikes - 1);
    return { ...item, likes, dislikes, userReaction: null };
  }

  if (current === "like") likes = Math.max(0, likes - 1);
  if (current === "dislike") dislikes = Math.max(0, dislikes - 1);

  if (type === "like") likes += 1;
  else dislikes += 1;

  return { ...item, likes, dislikes, userReaction: type };
}

function loadInitialPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialPosts;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialPosts;
  } catch {
    return initialPosts;
  }
}

// Gộp bài viết từ API vào danh sách hiện tại nhưng không thêm trùng id
function mergeUniquePosts(currentPosts, incomingPosts) {
  const existingIds = new Set(currentPosts.map((post) => String(post.id)));
  const uniqueIncoming = incomingPosts.filter(
    (post) => !existingIds.has(String(post.id))
  );
  if (uniqueIncoming.length === 0) return currentPosts;
  return [...currentPosts, ...uniqueIncoming];
}

function App() {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [sourceTab, setSourceTab] = useState("all"); // "all" | "local" | "api"
  const [searchQuery, setSearchQuery] = useState("");
  const [memberSearch, setMemberSearch] = useState("");

  // State Mapbox (Buổi 9)
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [attachedLocation, setAttachedLocation] = useState(null);

  // State REST API (Buổi 8)
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [apiNotice, setApiNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => mergeUniquePosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  async function handleReloadFromApi() {
    if (reloading) return;
    try {
      setReloading(true);
      setError("");
      setApiNotice("");
      const apiPosts = await getPosts();
      let addedCount = 0;
      setPosts((current) => {
        const next = mergeUniquePosts(current, apiPosts);
        addedCount = next.length - current.length;
        return next;
      });
      setApiNotice(
        addedCount > 0
          ? `Đã bổ sung ${addedCount} bài mới từ API.`
          : "Tất cả bài từ API đã có sẵn (không bị trùng)."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const isApi = String(post.id).startsWith("api-");
    const matchesSource =
      sourceTab === "all" ||
      (sourceTab === "api" && isApi) ||
      (sourceTab === "local" && !isApi);
    const matchesTopic =
      selectedTopic === "Tất cả" || post.topic === selectedTopic;
    const matchesLiked = !likedOnly || post.userReaction === "like";
    const matchesSearch =
      !normalizedQuery ||
      post.content.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery);

    return matchesSource && matchesTopic && matchesLiked && matchesSearch;
  });

  const apiCount = posts.filter((p) => String(p.id).startsWith("api-")).length;
  const localCount = posts.length - apiCount;
  const likedCount = posts.filter((p) => p.userReaction === "like").length;

  const hasActiveFilter =
    selectedTopic !== "Tất cả" ||
    likedOnly ||
    sourceTab !== "all" ||
    normalizedQuery !== "";

  function handleClearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSourceTab("all");
    setSearchQuery("");
  }

  // Danh sách thành viên duy nhất cho thanh bên phải
  const uniqueMembers = Array.from(
    posts
      .reduce((map, post) => {
        if (!map.has(post.author)) {
          map.set(post.author, {
            name: post.author,
            time: post.time,
            isApi: String(post.id).startsWith("api-"),
          });
        }
        return map;
      }, new Map())
      .values()
  ).filter((m) =>
    m.name.toLowerCase().includes(memberSearch.trim().toLowerCase())
  );

  async function handleAddPost(newPostData) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPostData);

      const localPost = {
        id: `local-${Date.now()}`,
        author: newPostData.author,
        topic: newPostData.topic,
        time: formatCurrentTime(),
        content: newPostData.content,
        likes: 0,
        dislikes: 0,
        userReaction: null,
        comments: [],
        location: attachedLocation || null,
        source: "local",
      };

      setPosts((prev) => [localPost, ...prev]);
      setShowForm(false);
      setAttachedLocation(null);
      setShowFeed(true);
      handleClearFilters();
      setApiNotice("Đã gửi bài viết thành công (mô phỏng POST JSONPlaceholder).");
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
  }

  function handleEditPost(postId, nextContent, nextTopic) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, content: nextContent, topic: nextTopic }
          : post
      )
    );
  }

  function handleDeletePost(postId) {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  }

  function handleResetSampleData() {
    localStorage.removeItem(STORAGE_KEY);
    setPosts(initialPosts);
    handleClearFilters();
    setApiNotice("Đã khôi phục về dữ liệu mẫu ban đầu.");
    setError("");
    setSendError("");
  }

  function handleReactPost(postId, type) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? applyReaction(post, type) : post
      )
    );
  }

  function handleAddComment(postId, commentData) {
    const newComment = {
      id: Date.now(),
      author: commentData.author,
      time: formatCurrentTime(),
      content: commentData.content,
      likes: 0,
      dislikes: 0,
      userReaction: null,
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  }

  function handleDeleteComment(postId, commentId) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter(
                (comment) => comment.id !== commentId
              ),
            }
          : post
      )
    );
  }

  function handleReactComment(postId, commentId, type) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId ? applyReaction(comment, type) : comment
              ),
            }
          : post
      )
    );
  }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const storyItems = posts.slice(0, 7);

  return (
    <div className="app-shell">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReloadFromApi={handleReloadFromApi}
        reloading={reloading}
        onResetSampleData={handleResetSampleData}
        onToggleForm={() => setShowForm((v) => !v)}
        showForm={showForm}
      />

      <div className="layout-shell">
        {/* Left Navigation Sidebar */}
        <aside className="left-sidebar" aria-label="Điều hướng chính">
          <nav className="side-nav">
            <button
              type="button"
              className={`side-nav-item ${sourceTab === "all" && !likedOnly ? "active" : ""}`}
              onClick={() => {
                setSourceTab("all");
                setLikedOnly(false);
                setShowFeed(true);
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="6" height="6" rx="1.5" />
                <rect x="11" y="3" width="6" height="6" rx="1.5" />
                <rect x="3" y="11" width="6" height="6" rx="1.5" />
                <rect x="11" y="11" width="6" height="6" rx="1.5" />
              </svg>
              <span>Bảng tin</span>
              <span className="nav-count">{posts.length}</span>
            </button>

            <button
              type="button"
              className={`side-nav-item ${sourceTab === "local" ? "active" : ""}`}
              onClick={() => {
                setSourceTab("local");
                setLikedOnly(false);
                setShowFeed(true);
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 5.5A1.5 1.5 0 015.5 4h9A1.5 1.5 0 0116 5.5v9a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 014 14.5v-9z" />
                <path d="M7 8h6M7 11.5h4" strokeLinecap="round" />
              </svg>
              <span>Cục bộ</span>
              <span className="nav-count">{localCount}</span>
            </button>

            <button
              type="button"
              className={`side-nav-item ${sourceTab === "api" ? "active" : ""}`}
              onClick={() => {
                setSourceTab("api");
                setLikedOnly(false);
                setShowFeed(true);
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="10" cy="10" r="6.5" />
                <path d="M3.5 10h13M10 3.5c2 2.2 2 10.8 0 13M10 3.5c-2 2.2-2 10.8 0 13" />
              </svg>
              <span>Từ API</span>
              <span className="nav-count">{apiCount}</span>
            </button>

            <button
              type="button"
              className={`side-nav-item ${likedOnly ? "active" : ""}`}
              onClick={() => {
                setLikedOnly((v) => !v);
                setShowFeed(true);
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path
                  d="M10 16.2s-6-3.7-6-8.1A3.4 3.4 0 0110 6a3.4 3.4 0 016 2.1c0 4.4-6 8.1-6 8.1z"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Đã thích</span>
              <span className="nav-count">{likedCount}</span>
            </button>

            <button
              type="button"
              className={`side-nav-item ${showMap ? "active" : ""}`}
              onClick={() => setShowMap((v) => !v)}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path
                  d="M10 17s5.5-4.7 5.5-8.5a5.5 5.5 0 10-11 0C4.5 12.3 10 17 10 17z"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="8.5" r="2" />
              </svg>
              <span>{showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}</span>
            </button>

            <button
              type="button"
              className="side-nav-item"
              onClick={() => setShowForm((v) => !v)}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M10 4.5v11M4.5 10h11" strokeLinecap="round" />
              </svg>
              <span>{showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}</span>
            </button>

            <button
              type="button"
              className="side-nav-item"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path
                  d="M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5z"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="2.2" />
              </svg>
              <span>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</span>
            </button>
          </nav>

          <div className="sidebar-section">
            <h3 className="sidebar-label">CHUYÊN MỤC</h3>
            <ul className="topic-list">
              {TOPICS.filter((t) => t !== "Tất cả").map((topic) => {
                const count = posts.filter((p) => p.topic === topic).length;
                const meta = TOPIC_META[topic];
                return (
                  <li key={topic}>
                    <button
                      type="button"
                      className={`topic-list-btn ${selectedTopic === topic ? "active" : ""}`}
                      onClick={() =>
                        setSelectedTopic((prev) =>
                          prev === topic ? "Tất cả" : topic
                        )
                      }
                    >
                      <span
                        className="topic-thumb"
                        style={{ background: meta.bg }}
                        aria-hidden="true"
                      >
                        {meta.short}
                      </span>
                      <span className="topic-list-name">{topic}</span>
                      {count > 0 && <span className="violet-badge">{count}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Center Main Content */}
        <main className="main-content">
          {/* Stories Row */}
          <section className="stories-section" aria-label="Nổi bật">
            <h2 className="section-title">Nổi bật</h2>
            <div className="stories-row">
              {storyItems.map((item, idx) => {
                const isApi = String(item.id).startsWith("api-");
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="story-card"
                    style={{
                      background: STORY_GRADIENTS[idx % STORY_GRADIENTS.length],
                    }}
                    onClick={() => {
                      setSearchQuery(item.author);
                      setShowFeed(true);
                    }}
                    title={`Xem bài của ${item.author}`}
                  >
                    {idx === 0 && (
                      <span className={`story-pill ${isApi ? "api" : "live"}`}>
                        {isApi ? "API" : "MỚI"}
                      </span>
                    )}
                    <div className="story-footer">
                      <span
                        className="story-avatar"
                        style={{ background: getAvatarBg(item.author) }}
                      >
                        {getInitials(item.author)}
                      </span>
                      <span className="story-name">{item.author}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Status banners */}
          {loading && (
            <p className="status-banner status-loading" role="status">
              Đang tải bài viết từ API...
            </p>
          )}
          {reloading && !loading && (
            <p className="status-banner status-loading" role="status">
              Đang làm mới dữ liệu từ API...
            </p>
          )}
          {error && (
            <p className="status-banner status-error" role="alert">
              {error}. Đang dùng dữ liệu mẫu.
            </p>
          )}
          {apiNotice && !loading && !reloading && !error && (
            <p className="status-banner status-ok" role="status">
              {apiNotice}
            </p>
          )}

          {/* Mapbox Panel (Buổi 9) */}
          {showMap && (
            <section className="map-panel" aria-label="Bản đồ cộng đồng">
              <div className="map-panel-head">
                <h2 className="section-title">Bản đồ cộng đồng Letters Social</h2>
                <span className="mono-tag">Mapbox GL</span>
              </div>
              <MapView onLocationChange={setSelectedLocation} />
              <div className="map-panel-footer">
                {selectedLocation ? (
                  <p className="map-coords">
                    Đã chọn: <strong>{selectedLocation.lat.toFixed(5)}</strong>,{" "}
                    <strong>{selectedLocation.lng.toFixed(5)}</strong>
                  </p>
                ) : (
                  <p className="map-coords muted">
                    Nhấn vào bản đồ hoặc tìm địa điểm để chọn vị trí.
                  </p>
                )}
                {selectedLocation && (
                  <button
                    type="button"
                    className="btn-violet"
                    onClick={() => {
                      setAttachedLocation(selectedLocation);
                      setShowForm(true);
                      setApiNotice("Đã đính kèm vị trí vào biểu mẫu đăng bài.");
                    }}
                  >
                    Sử dụng vị trí này cho bài đăng
                  </button>
                )}
              </div>
            </section>
          )}

          {/* Create Post Form */}
          {showForm && (
            <div className="composer-wrap">
              {sending && (
                <p className="status-banner status-loading" role="status">
                  Đang gửi bài viết lên JSONPlaceholder...
                </p>
              )}
              {sendError && (
                <p className="status-banner status-error" role="alert">
                  {sendError}. Nội dung biểu mẫu vẫn được giữ nguyên để bạn thử lại.
                </p>
              )}
              <CreatePostForm
                onAddPost={handleAddPost}
                sending={sending}
                attachedLocation={attachedLocation}
                onClearLocation={() => setAttachedLocation(null)}
              />
            </div>
          )}

          {/* Recent Post Header & Inline Filter Tabs */}
          <div className="feed-topbar">
            <div className="feed-title-wrap">
              <h2 className="section-title">Bài viết mới nhất</h2>
              <span className="feed-counter">
                Đang hiển thị {filteredPosts.length}/{posts.length}
              </span>
            </div>

            <div className="feed-tabs">
              <button
                type="button"
                className={`feed-tab ${sourceTab === "all" && !likedOnly ? "active" : ""}`}
                onClick={() => {
                  setSourceTab("all");
                  setLikedOnly(false);
                }}
              >
                Tất cả
              </button>
              <button
                type="button"
                className={`feed-tab ${sourceTab === "local" ? "active" : ""}`}
                onClick={() => setSourceTab("local")}
              >
                Cục bộ
              </button>
              <button
                type="button"
                className={`feed-tab ${sourceTab === "api" ? "active" : ""}`}
                onClick={() => setSourceTab("api")}
              >
                Từ API
              </button>
              <label className="liked-chip">
                <input
                  type="checkbox"
                  checked={likedOnly}
                  onChange={(e) => setLikedOnly(e.target.checked)}
                />
                <span>Đã thích</span>
              </label>

              <select
                id="topic-filter"
                className="inline-topic-select"
                aria-label="Lọc theo chủ đề"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>

              {hasActiveFilter && (
                <button
                  type="button"
                  className="clear-filter-btn"
                  onClick={handleClearFilters}
                >
                  Xóa lọc
                </button>
              )}
            </div>
          </div>

          {showFeed && (
            <NewsFeed
              posts={filteredPosts}
              onReactPost={handleReactPost}
              onEditPost={handleEditPost}
              onDeletePost={handleDeletePost}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
              onReactComment={handleReactComment}
            />
          )}

          <Footer />
        </main>

        {/* Right Sidebar */}
        <aside className="right-sidebar" aria-label="Thành viên và nguồn dữ liệu">
          <div className="right-search">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Tìm thành viên..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
            />
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-label">THÀNH VIÊN</h3>
            <ul className="member-list">
              {uniqueMembers.map((member) => (
                <li key={member.name}>
                  <button
                    type="button"
                    className="member-row"
                    onClick={() => setSearchQuery(member.name)}
                    title={`Lọc bài của ${member.name}`}
                  >
                    <span
                      className="member-avatar"
                      style={{ background: getAvatarBg(member.name) }}
                    >
                      {getInitials(member.name)}
                    </span>
                    <span className="member-name">{member.name}</span>
                    {member.isApi ? (
                      <span className="member-time">{member.time}</span>
                    ) : (
                      <span className="online-dot" aria-label="Trực tuyến" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-label">NGUỒN DỮ LIỆU</h3>
            <div className="source-summary-list">
              <div className="source-summary-row">
                <span className="source-dot local" />
                <span className="source-summary-name">Bài cục bộ</span>
                <span className="member-time">{localCount}</span>
              </div>
              <div className="source-summary-row">
                <span className="source-dot api" />
                <span className="source-summary-name">JSONPlaceholder API</span>
                <span className="member-time">{apiCount}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
