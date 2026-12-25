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
  const isApiPost = String(post.id).startsWith("api-");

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
    <article className={`post-card ${isApiPost ? "is-api" : "is-local"}`}>
      <div className="post-header">
        <div className="post-meta-block">
          <div className="post-meta-top">
            <span className={`source-stamp ${isApiPost ? "api" : "local"}`}>
              {isApiPost ? "API" : "CỤC BỘ"}
            </span>
            {post.topic && <span className="topic-tag">{post.topic}</span>}
            <span className="post-time">{post.time}</span>
          </div>
          <h3 className="post-author-name">{post.author}</h3>
        </div>

        <div className="post-manage-actions">
          <button
            type="button"
            className="icon-action-btn"
            aria-label="Sửa bài viết"
            title="Sửa bài viết"
            onClick={handleStartEdit}
          >
            <UseAnimations animation={editIcon} size={17} />
          </button>
          <button
            type="button"
            className="icon-action-btn danger"
            aria-label="Xóa bài viết"
            title="Xóa bài viết"
            onClick={() => onDeletePost(post.id)}
          >
            <UseAnimations animation={trash2} size={17} />
          </button>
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
            <button type="submit" className="btn-ink">
              Lưu thay đổi
            </button>
            <button
              type="button"
              className="btn-outline"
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
              {expanded ? "Thu gọn ↑" : "Xem thêm →"}
            </button>
          )}
        </>
      )}

      <div className="post-action-bar">
        <div className="reaction-group">
          <button
            type="button"
            className={`action-btn ${post.userReaction === "like" ? "active-like" : ""}`}
            onClick={() => onReactPost(post.id, "like")}
          >
            <UseAnimations
              animation={thumbUp}
              size={18}
              active={post.userReaction === "like"}
            />
            <span>Thích ({post.likes})</span>
          </button>

          <button
            type="button"
            className={`action-btn ${post.userReaction === "dislike" ? "active-dislike" : ""}`}
            onClick={() => onReactPost(post.id, "dislike")}
          >
            <UseAnimations
              animation={thumbsDown}
              size={18}
              active={post.userReaction === "dislike"}
            />
            <span>Không thích ({post.dislikes})</span>
          </button>
        </div>

        <button
          type="button"
          className={`action-btn ${showComments ? "active-comment" : ""}`}
          onClick={() => setShowComments((prev) => !prev)}
        >
          <UseAnimations animation={messageCircle} size={18} />
          <span>Bình luận ({post.comments.length})</span>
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
