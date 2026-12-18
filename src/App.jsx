import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

const STORAGE_KEY = "letters_social_posts_v1";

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
    // Bấm lại cùng nút -> bỏ chọn
    if (type === "like") likes = Math.max(0, likes - 1);
    else dislikes = Math.max(0, dislikes - 1);
    return { ...item, likes, dislikes, userReaction: null };
  }

  // Nếu đang chọn nút kia thì giảm bên cũ trước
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
    <>
      <Header />
      <main className="page">
        <CreatePostForm onAddPost={handleAddPost} />

        <button onClick={() => setShowFeed((prev) => !prev)}>
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>

        {showFeed && (
          <NewsFeed
            posts={posts}
            onReactPost={handleReactPost}
            onAddComment={handleAddComment}
            onReactComment={handleReactComment}
          />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
