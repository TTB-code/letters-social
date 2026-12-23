import { useState } from "react";
import UseAnimations from "react-useanimations";
import thumbUp from "react-useanimations/lib/thumbUp";
import thumbsDown from "react-useanimations/lib/thumbsDown";
import messageCircle from "react-useanimations/lib/messageCircle";
import CommentSection from "./CommentSection";

const PREVIEW_LENGTH = 120;

function PostCard({ post, onReactPost, onAddComment, onReactComment }) {
  const [showComments, setShowComments] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const isLongPost = post.content.length > PREVIEW_LENGTH;

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time}</span>
      </div>

      <p className="post-content">
        {expanded || !isLongPost
          ? post.content
          : `${post.content.slice(0, PREVIEW_LENGTH)}...`}
      </p>

      {isLongPost && (
        <button
          type="button"
          className="expand-btn"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
        </button>
      )}

      <div className="post-actions">
        <div className="reaction-group">
          <button
            type="button"
            className={`reaction-btn ${post.userReaction === "like" ? "active-like" : ""}`}
            onClick={() => onReactPost(post.id, "like")}
          >
            <UseAnimations
              animation={thumbUp}
              size={20}
              active={post.userReaction === "like"}
            />
            <span>Thích ({post.likes})</span>
          </button>

          <button
            type="button"
            className={`reaction-btn ${post.userReaction === "dislike" ? "active-dislike" : ""}`}
            onClick={() => onReactPost(post.id, "dislike")}
          >
            <UseAnimations
              animation={thumbsDown}
              size={20}
              active={post.userReaction === "dislike"}
            />
            <span>Không thích ({post.dislikes})</span>
          </button>
        </div>

        <button
          type="button"
          className="reaction-btn"
          onClick={() => setShowComments((prev) => !prev)}
        >
          <UseAnimations animation={messageCircle} size={20} />
          <span>Bình luận ({post.comments.length})</span>
        </button>
      </div>

      {showComments && (
        <CommentSection
          postId={post.id}
          comments={post.comments}
          onAddComment={onAddComment}
          onReactComment={onReactComment}
        />
      )}
    </article>
  );
}

export default PostCard;
