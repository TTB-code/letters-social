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
          Hãy thử đổi bộ lọc hoặc bấm nút + để tạo bài viết mới.
        </p>
      </div>
    );
  }

  return (
    <section className="posts-grid" aria-label="Danh sách bài viết">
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
