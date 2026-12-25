import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

const STORAGE_KEY = "letters_social_posts_v1";
const TOPICS = ["Tất cả", "React", "JavaScript", "UI/UX", "Chia sẻ học tập"];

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
  const [searchQuery, setSearchQuery] = useState("");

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
    const matchesTopic =
      selectedTopic === "Tất cả" || post.topic === selectedTopic;
    const matchesLiked = !likedOnly || post.userReaction === "like";
    const matchesSearch =
      !normalizedQuery ||
      post.content.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery);

    return matchesTopic && matchesLiked && matchesSearch;
  });

  const apiCount = posts.filter((p) => String(p.id).startsWith("api-")).length;
  const localCount = posts.length - apiCount;

  const hasActiveFilter =
    selectedTopic !== "Tất cả" || likedOnly || normalizedQuery !== "";

  function handleClearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSearchQuery("");
  }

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
        source: "local",
      };

      setPosts((prev) => [localPost, ...prev]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setSearchQuery("");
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

  return (
    <div className="app-shell">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReloadFromApi={handleReloadFromApi}
        reloading={reloading}
        onResetSampleData={handleResetSampleData}
      />

      <main className="editorial-layout">
        <aside className="sidebar-rail" aria-label="Bảng điều khiển và bộ lọc">
          <section className="dispatch-box">
            <h2 className="rail-heading">Tổng quan bảng tin</h2>
            <div className="dispatch-stats">
              <div className="stat-cell">
                <span className="stat-num">{posts.length}</span>
                <span className="stat-label">Tổng số bài</span>
              </div>
              <div className="stat-cell">
                <span className="stat-num local">{localCount}</span>
                <span className="stat-label">Cục bộ</span>
              </div>
              <div className="stat-cell">
                <span className="stat-num api">{apiCount}</span>
                <span className="stat-label">Từ API</span>
              </div>
            </div>

            <div className="rail-actions">
              <button
                type="button"
                className="btn-accent full-width"
                onClick={() => setShowForm((v) => !v)}
              >
                {showForm ? "Đóng biểu mẫu" : "+ Viết bài mới"}
              </button>
              <button
                type="button"
                className="btn-outline full-width"
                onClick={() => setShowFeed((prev) => !prev)}
              >
                {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
              </button>
            </div>
          </section>

          <section className="filter-panel" aria-label="Bộ lọc bài viết">
            <h2 className="rail-heading">Chuyên mục & Bộ lọc</h2>

            <div className="topic-select-wrap">
              <label htmlFor="topic-filter">Chủ đề</label>
              <select
                id="topic-filter"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <label className="liked-filter">
              <input
                type="checkbox"
                checked={likedOnly}
                onChange={(e) => setLikedOnly(e.target.checked)}
              />
              <span>Chỉ xem bài đã thích</span>
            </label>

            <div className="filter-summary">
              <span className="filter-count">
                Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  className="clear-filter-btn"
                  onClick={handleClearFilters}
                >
                  Xóa bộ lọc
                </button>
              )}
            </div>
          </section>
        </aside>

        <div className="feed-column">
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
              <CreatePostForm onAddPost={handleAddPost} sending={sending} />
            </div>
          )}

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
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
