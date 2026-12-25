import { useState } from "react";
import UseAnimations from "react-useanimations";
import thumbUp from "react-useanimations/lib/thumbUp";
import thumbsDown from "react-useanimations/lib/thumbsDown";
import trash2 from "react-useanimations/lib/trash2";

function CommentSection({
  postId,
  comments,
  onAddComment,
  onDeleteComment,
  onReactComment,
}) {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanContent = content.trim();

    if (!cleanAuthor || !cleanContent) {
      setError("Vui lòng nhập tên và nội dung bình luận.");
      return;
    }

    onAddComment(postId, {
      author: cleanAuthor,
      content: cleanContent,
    });

    setAuthor("");
    setContent("");
    setError("");
  }

  return (
    <div className="comment-section">
      {comments.length === 0 ? (
        <p className="comment-empty">
          Chưa có phản hồi nào. Hãy để lại dòng ghi chú đầu tiên.
        </p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-item">
              <div className="comment-header">
                <div className="comment-author-line">
                  <strong>{comment.author}</strong>
                  <span className="comment-time">{comment.time}</span>
                </div>
                <button
                  type="button"
                  className="icon-action-btn danger small"
                  aria-label="Xóa bình luận"
                  title="Xóa bình luận"
                  onClick={() => onDeleteComment(postId, comment.id)}
                >
                  <UseAnimations animation={trash2} size={14} />
                </button>
              </div>
              <p className="comment-content">{comment.content}</p>
              <div className="comment-actions">
                <button
                  type="button"
                  className={`comment-react-btn ${comment.userReaction === "like" ? "active-like" : ""}`}
                  onClick={() => onReactComment(postId, comment.id, "like")}
                >
                  <UseAnimations
                    animation={thumbUp}
                    size={15}
                    active={comment.userReaction === "like"}
                  />
                  <span>{comment.likes}</span>
                </button>
                <button
                  type="button"
                  className={`comment-react-btn ${comment.userReaction === "dislike" ? "active-dislike" : ""}`}
                  onClick={() => onReactComment(postId, comment.id, "dislike")}
                >
                  <UseAnimations
                    animation={thumbsDown}
                    size={15}
                    active={comment.userReaction === "dislike"}
                  />
                  <span>{comment.dislikes}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Tên..."
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (error) setError("");
          }}
        />
        <input
          type="text"
          placeholder="Viết phản hồi..."
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError("");
          }}
        />
        <button type="submit" className="btn-ink">
          Gửi
        </button>
      </form>
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}

export default CommentSection;
