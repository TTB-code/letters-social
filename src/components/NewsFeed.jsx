import { useEffect, useState } from "react";
import PostCard from "./PostCard";

const TOPICS = ["Tất cả", "React", "JavaScript", "UI/UX", "Chia sẻ học tập"];

function NewsFeed({ posts, onReactPost, onAddComment, onReactComment }) {
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  const filteredPosts =
    selectedTopic === "Tất cả"
      ? posts
      : posts.filter((post) => post.topic === selectedTopic);

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>Bảng tin ({filteredPosts.length} bài viết)</h2>
        <div className="topic-filter">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`filter-btn ${selectedTopic === topic ? "active" : ""}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="feed-empty">Chưa có bài viết nào thuộc chủ đề này.</p>
      ) : (
        filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onReactPost={onReactPost}
            onAddComment={onAddComment}
            onReactComment={onReactComment}
          />
        ))
      )}
    </section>
  );
}

export default NewsFeed;
