import { useState } from "react";
import UseAnimations from "react-useanimations";
import thumbUp from "react-useanimations/lib/thumbUp";
import thumbsDown from "react-useanimations/lib/thumbsDown";

function CommentSection({ postId, comments, onAddComment, onReactComment }) {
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
        <p className="comment-empty">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-item">
              <div className="comment-header">
                <strong>{comment.author}</strong>
                <span>{comment.time}</span>
              </div>
              <p className="comment-content">{comment.content}</p>
              <div className="comment-actions">
                <button
                  type="button"
                  className={`reaction-btn ${comment.userReaction === "like" ? "active-like" : ""}`}
                  onClick={() => onReactComment(postId, comment.id, "like")}
                >
                  <UseAnimations
                    animation={thumbUp}
                    size={18}
                    active={comment.userReaction === "like"}
                  />
                  <span>{comment.likes}</span>
                </button>
                <button
                  type="button"
                  className={`reaction-btn ${comment.userReaction === "dislike" ? "active-dislike" : ""}`}
                  onClick={() => onReactComment(postId, comment.id, "dislike")}
                >
                  <UseAnimations
                    animation={thumbsDown}
                    size={18}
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
          placeholder="Tên của bạn..."
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (error) setError("");
          }}
        />
        <input
          type="text"
          placeholder="Viết bình luận..."
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError("");
          }}
        />
        <button type="submit">Gửi</button>
      </form>
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}

export default CommentSection;
