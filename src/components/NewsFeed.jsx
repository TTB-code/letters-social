import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onReactPost, onAddComment, onReactComment }) {
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  if (posts.length === 0) {
    return (
      <p className="empty-feed">
        Chưa có bài viết nào. Hãy đăng bài đầu tiên!
      </p>
    );
  }

  return (
    <section className="feed news-feed">
      <h2>Bảng tin ({posts.length} bài viết)</h2>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onReactPost={onReactPost}
          onAddComment={onAddComment}
          onReactComment={onReactComment}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
