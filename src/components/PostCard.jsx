import { useState } from "react";
import UseAnimations from "react-useanimations";
import thumbUp from "react-useanimations/lib/thumbUp";
import thumbsDown from "react-useanimations/lib/thumbsDown";
import messageCircle from "react-useanimations/lib/messageCircle";
import editIcon from "react-useanimations/lib/edit";
import trash2 from "react-useanimations/lib/trash2";
import CommentSection from "./CommentSection";

const PREVIEW_LENGTH = 120;
const TOPICS = ["React", "JavaScript", "UI/UX", "Chia sẻ học tập"];
const AVATAR_COLORS = ["#1877F2", "#42B72A", "#F59E0B", "#EC4899", "#8B5CF6"];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarColor(name) {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i);
  }
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

function PostCard({
  post,
  onReactPost,
  onEditPost,
  onDeletePost,
  onAddComment,
  onDeleteComment,
  onReactComment,
}) {
  const [showComments, setShowComments] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [editTopic, setEditTopic] = useState(post.topic || "React");
  const [editError, setEditError] = useState("");

  const isLongPost = post.content.length > PREVIEW_LENGTH;

  function handleStartEdit() {
    setEditContent(post.content);
    setEditTopic(post.topic || "React");
    setEditError("");
    setIsEditing(true);
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const cleaned = editContent.replace(/<[^>]*>/g, "").trim();
    if (cleaned.length < 5) {
      setEditError("Nội dung bài viết cần tối thiểu 5 ký tự.");
      return;
    }
    onEditPost(post.id, cleaned, editTopic);
    setIsEditing(false);
    setEditError("");
  }

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author-row">
          <div
            className="avatar-circle"
            style={{ backgroundColor: getAvatarColor(post.author) }}
            aria-hidden="true"
          >
            {getInitials(post.author)}
          </div>
          <div className="post-author-info">
            <div className="post-author-line">
              <strong>{post.author}</strong>
              {post.topic && <span className="topic-badge">{post.topic}</span>}
            </div>
            <span className="post-time">{post.time} · Công khai</span>
          </div>
        </div>

        <div className="post-manage-actions">
          <button
            type="button"
            className="icon-action-btn"
            aria-label="Sửa bài viết"
            title="Sửa bài viết"
            onClick={handleStartEdit}
          >
            <UseAnimations animation={editIcon} size={18} />
          </button>
          <button
            type="button"
            className="icon-action-btn danger"
            aria-label="Xóa bài viết"
            title="Xóa bài viết"
            onClick={() => onDeletePost(post.id)}
          >
            <UseAnimations animation={trash2} size={18} />
          </button>
        </div>
      </div>

      {isEditing ? (
        <form onSubmit={handleSaveEdit} className="edit-post-form">
          <select
            value={editTopic}
            onChange={(e) => setEditTopic(e.target.value)}
            aria-label="Chọn chủ đề"
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <textarea
            rows="3"
            value={editContent}
            onChange={(e) => {
              setEditContent(e.target.value);
              if (editError) setEditError("");
            }}
          />
          {editError && <small className="error-text">{editError}</small>}
          <div className="edit-post-actions">
            <button type="submit" className="primary-btn">
              Lưu thay đổi
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setIsEditing(false)}
            >
              Hủy
            </button>
          </div>
        </form>
      ) : (
        <>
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
        </>
      )}

      <div className="post-stats-row">
        <span className="post-stats-reactions">
          <span className="stat-pill like-stat">{post.likes} thích</span>
          {post.dislikes > 0 && (
            <span className="stat-pill dislike-stat">
              {post.dislikes} không thích
            </span>
          )}
        </span>
        <button
          type="button"
          className="stats-comment-link"
          onClick={() => setShowComments((prev) => !prev)}
        >
          {post.comments.length} bình luận
        </button>
      </div>

      <div className="fb-action-bar">
        <button
          type="button"
          className={`fb-action-btn ${post.userReaction === "like" ? "active-like" : ""}`}
          onClick={() => onReactPost(post.id, "like")}
        >
          <UseAnimations
            animation={thumbUp}
            size={20}
            active={post.userReaction === "like"}
          />
          <span>Thích</span>
        </button>

        <button
          type="button"
          className={`fb-action-btn ${post.userReaction === "dislike" ? "active-dislike" : ""}`}
          onClick={() => onReactPost(post.id, "dislike")}
        >
          <UseAnimations
            animation={thumbsDown}
            size={20}
            active={post.userReaction === "dislike"}
          />
          <span>Không thích</span>
        </button>

        <button
          type="button"
          className={`fb-action-btn ${showComments ? "active-comment" : ""}`}
          onClick={() => setShowComments((prev) => !prev)}
        >
          <UseAnimations animation={messageCircle} size={20} />
          <span>Bình luận</span>
        </button>
      </div>

      {showComments && (
        <CommentSection
          postId={post.id}
          comments={post.comments}
          onAddComment={onAddComment}
          onDeleteComment={onDeleteComment}
          onReactComment={onReactComment}
        />
      )}
    </article>
  );
}

export default PostCard;
