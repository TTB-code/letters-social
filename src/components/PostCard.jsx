import { useState } from "react";
import UseAnimations from "react-useanimations";
import thumbUp from "react-useanimations/lib/thumbUp";
import thumbsDown from "react-useanimations/lib/thumbsDown";
import messageCircle from "react-useanimations/lib/messageCircle";
import editIcon from "react-useanimations/lib/edit";
import trash2 from "react-useanimations/lib/trash2";
import CommentSection from "./CommentSection";

const PREVIEW_LENGTH = 90;
const TOPICS = ["React", "JavaScript", "UI/UX", "Chia sẻ học tập"];

const COVER_STYLES = {
  React: "linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #0ea5e9 100%)",
  JavaScript: "linear-gradient(135deg, #d97706 0%, #f59e0b 55%, #fb923c 100%)",
  "UI/UX": "linear-gradient(135deg, #6d28d9 0%, #a855f7 55%, #ec4899 100%)",
  "Chia sẻ học tập": "linear-gradient(135deg, #0f766e 0%, #0d9488 55%, #38bdf8 100%)",
};

const AVATAR_PALETTE = ["#5b46c7", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#6366f1"];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarBg(name) {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return AVATAR_PALETTE[sum % AVATAR_PALETTE.length];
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

  const isLongPost =
    post.content.length > PREVIEW_LENGTH || post.content.includes("\n");
  const isApiPost = String(post.id).startsWith("api-");
  const coverBg =
    COVER_STYLES[post.topic] ||
    "linear-gradient(135deg, #475569 0%, #64748b 100%)";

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
      {/* Visual Cover Banner */}
      <div className="post-cover" style={{ background: coverBg }}>
        <div className="cover-shapes" aria-hidden="true">
          <span className="cover-circle c1" />
          <span className="cover-circle c2" />
        </div>
        <div className="post-cover-top">
          <span className={`source-chip ${isApiPost ? "api" : "local"}`}>
            {isApiPost ? "API" : "MỚI"}
          </span>
          <div className="cover-manage">
            <button
              type="button"
              className="cover-icon-btn"
              aria-label="Sửa bài viết"
              title="Sửa bài viết"
              onClick={handleStartEdit}
            >
              <UseAnimations animation={editIcon} size={15} strokeColor="#ffffff" />
            </button>
            <button
              type="button"
              className="cover-icon-btn danger"
              aria-label="Xóa bài viết"
              title="Xóa bài viết"
              onClick={() => onDeletePost(post.id)}
            >
              <UseAnimations animation={trash2} size={15} strokeColor="#ffffff" />
            </button>
          </div>
        </div>
        <span className="cover-topic-label">{post.topic || "Chia sẻ"}</span>
      </div>

      {/* Card Body */}
      <div className="post-body">
        <div className="post-author-row">
          <div className="post-author-left">
            <span
              className="post-avatar"
              style={{ background: getAvatarBg(post.author) }}
              aria-hidden="true"
            >
              {getInitials(post.author)}
            </span>
            <div className="post-author-meta">
              <strong>{post.author}</strong>
              <span className="post-time">{post.time}</span>
            </div>
          </div>

          <div className="post-inline-stats">
            <span className="inline-stat">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.162-.682 22.045 22.045 0 01-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 018-2.828A4.5 4.5 0 0118 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 01-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 01-.69.001l-.002-.001z" />
              </svg>
              {post.likes}
            </span>
            <span className="inline-stat">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3.43 2.524A41.29 41.29 0 0110 2c2.236 0 4.43.18 6.57.524 1.437.231 2.43 1.49 2.43 2.902v5.148c0 1.413-.993 2.67-2.43 2.902a41.102 41.102 0 01-3.55.414c-.28.02-.521.18-.643.413l-1.712 3.293a.75.75 0 01-1.33 0l-1.713-3.293a.783.783 0 00-.642-.413 41.108 41.108 0 01-3.55-.414C1.993 13.245 1 11.986 1 10.574V5.426c0-1.413.993-2.67 2.43-2.902z"
                  clipRule="evenodd"
                />
              </svg>
              {post.comments.length}
            </span>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveEdit} className="edit-post-form">
            <select
              value={editTopic}
              onChange={(e) => setEditTopic(e.target.value)}
              aria-label="Chọn chuyên mục"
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
              <button type="submit" className="btn-violet">
                Lưu
              </button>
              <button
                type="button"
                className="btn-soft"
                onClick={() => setIsEditing(false)}
              >
                Hủy
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="post-hashtags">
              #{(post.topic || "Chia sẻ").replace(/\s+/g, "")}{" "}
              <span>#{isApiPost ? "API" : "LettersSocial"}</span>
            </p>
            {post.location && (
              <span
                className="post-location-badge"
                title={`Tọa độ: ${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)}`}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                    clipRule="evenodd"
                  />
                </svg>
                Có vị trí đính kèm
              </span>
            )}
            <p className={`post-content ${!expanded && isLongPost ? "clamped" : ""}`}>
              {expanded || !isLongPost
                ? post.content
                : `${post.content.replace(/\s+/g, " ").slice(0, PREVIEW_LENGTH)}...`}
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

        <div className="post-action-row">
          <button
            type="button"
            className={`card-action-btn ${post.userReaction === "like" ? "active-like" : ""}`}
            onClick={() => onReactPost(post.id, "like")}
          >
            <UseAnimations
              animation={thumbUp}
              size={17}
              active={post.userReaction === "like"}
            />
            <span>Thích</span>
          </button>

          <button
            type="button"
            className={`card-action-btn ${post.userReaction === "dislike" ? "active-dislike" : ""}`}
            onClick={() => onReactPost(post.id, "dislike")}
          >
            <UseAnimations
              animation={thumbsDown}
              size={17}
              active={post.userReaction === "dislike"}
            />
            <span>{post.dislikes > 0 ? `(${post.dislikes})` : "Không"}</span>
          </button>

          <button
            type="button"
            className={`card-action-btn ${showComments ? "active-comment" : ""}`}
            onClick={() => setShowComments((prev) => !prev)}
          >
            <UseAnimations animation={messageCircle} size={17} />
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
      </div>
    </article>
  );
}

export default PostCard;
