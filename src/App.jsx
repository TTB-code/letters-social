import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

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

function App() {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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

  const hasActiveFilter =
    selectedTopic !== "Tất cả" || likedOnly || normalizedQuery !== "";

  function handleClearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSearchQuery("");
  }

  function handleAddPost(newPostData) {
    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formatCurrentTime(),
      content: newPostData.content,
      likes: 0,
      dislikes: 0,
      userReaction: null,
      comments: [],
    };

    // Thêm bài viết mới lên đầu danh sách theo nguyên tắc bất biến
    setPosts((prev) => [newPost, ...prev]);
    setShowForm(false);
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
        postCount={posts.length}
        onResetSampleData={handleResetSampleData}
      />

      <main className="page">
        <section className="fb-composer-card" aria-label="Tạo bài viết nhanh">
          <div className="fb-composer-top">
            <div className="avatar-circle composer-avatar" aria-hidden="true">
              B
            </div>
            <button
              type="button"
              className="fb-composer-trigger"
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm
                ? "Đóng biểu mẫu đăng bài"
                : "Bạn đang nghĩ gì thế? Chia sẻ với lớp học..."}
            </button>
          </div>
          <div className="fb-composer-bottom">
            <button
              type="button"
              className="fb-composer-subbtn primary-text"
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
            </button>
            <button
              type="button"
              className="fb-composer-subbtn"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
          </div>
        </section>

        {showForm && <CreatePostForm onAddPost={handleAddPost} />}

        <section className="filter-panel" aria-label="Bộ lọc bài viết">
          <div className="filter-controls">
            <div className="topic-select-wrap">
              <label htmlFor="topic-filter">Chủ đề:</label>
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
          </div>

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
      </main>

      <Footer />
    </div>
  );
}

export default App;
