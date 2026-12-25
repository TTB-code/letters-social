import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onReactPost,
  onEditPost,
  onDeletePost,
  onAddComment,
  onDeleteComment,
  onReactComment,
}) {
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  if (posts.length === 0) {
    return (
      <div className="empty-feed">
        <p className="empty-feed-title">Chưa có bài viết nào phù hợp.</p>
        <p className="empty-feed-sub">
          Hãy thử đổi bộ lọc hoặc viết một bài mới cho bảng tin hôm nay.
        </p>
      </div>
    );
  }

  return (
    <section className="feed news-feed">
      <div className="feed-head-bar">
        <h2>Bảng tin ({posts.length})</h2>
        <span className="feed-head-rule" aria-hidden="true" />
      </div>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onReactPost={onReactPost}
          onEditPost={onEditPost}
          onDeletePost={onDeletePost}
          onAddComment={onAddComment}
          onDeleteComment={onDeleteComment}
          onReactComment={onReactComment}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
