import { useState } from "react";

const MAX_CONTENT_LENGTH = 250;

// Hàm khử trùng và chuẩn hóa chuỗi đầu vào
function sanitizeText(rawText) {
  return rawText
    .replace(/<[^>]*>/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function CreatePostForm({
  onAddPost,
  sending = false,
  attachedLocation = null,
  onClearLocation,
}) {
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState("React");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});

  function validateForm(cleanAuthor, cleanContent) {
    const nextErrors = {};

    if (!cleanAuthor) {
      nextErrors.author = "Vui lòng nhập tên tác giả.";
    } else if (cleanAuthor.length < 2) {
      nextErrors.author = "Tên tác giả phải có ít nhất 2 ký tự.";
    }

    if (!cleanContent) {
      nextErrors.content = "Nội dung bài viết không được để trống.";
    } else if (cleanContent.length < 5) {
      nextErrors.content = "Nội dung bài viết cần tối thiểu 5 ký tự.";
    } else if (cleanContent.length > MAX_CONTENT_LENGTH) {
      nextErrors.content = `Nội dung không được vượt quá ${MAX_CONTENT_LENGTH} ký tự.`;
    }

    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;

    const cleanAuthor = sanitizeText(author);
    const cleanContent = sanitizeText(content);

    const validationErrors = validateForm(cleanAuthor, cleanContent);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Chờ kết quả POST từ App: chỉ reset form khi gửi thành công
    const ok = await onAddPost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
    });

    if (ok !== false) {
      setAuthor("");
      setTopic("React");
      setContent("");
      setErrors({});
    }
  }

  return (
    <section className="post-form-card" aria-label="Biểu mẫu soạn bài viết">
      <div className="form-card-head">
        <h2>Soạn thư mới</h2>
        <span className="mono-tag">POST /posts</span>
      </div>
      <form onSubmit={handleSubmit} className="post-form" noValidate>
        <div className="form-row-split">
          <div className="form-group">
            <label htmlFor="author">Người gửi</label>
            <input
              id="author"
              type="text"
              placeholder="Họ và tên của bạn..."
              value={author}
              disabled={sending}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (errors.author) setErrors((prev) => ({ ...prev, author: "" }));
              }}
            />
            {errors.author && <small className="error-text">{errors.author}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="topic">Chuyên mục</label>
            <select
              id="topic"
              value={topic}
              disabled={sending}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="React">React</option>
              <option value="JavaScript">JavaScript</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Chia sẻ học tập">Chia sẻ học tập</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="content">
            Nội dung ({content.length}/{MAX_CONTENT_LENGTH})
          </label>
          <textarea
            id="content"
            rows="3"
            placeholder="Viết chia sẻ hôm nay của bạn..."
            value={content}
            disabled={sending}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) setErrors((prev) => ({ ...prev, content: "" }));
            }}
          />
          {errors.content && <small className="error-text">{errors.content}</small>}
        </div>

        <div className="form-actions-row">
          {attachedLocation && (
            <div className="attached-location-pill">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                  clipRule="evenodd"
                />
              </svg>
              <span>
                Vị trí: {attachedLocation.lat.toFixed(4)},{" "}
                {attachedLocation.lng.toFixed(4)}
              </span>
              {onClearLocation && (
                <button
                  type="button"
                  className="attached-location-remove"
                  onClick={onClearLocation}
                  aria-label="Gỡ vị trí đính kèm"
                  title="Gỡ vị trí"
                >
                  ×
                </button>
              )}
            </div>
          )}
          <button type="submit" className="btn-ink" disabled={sending}>
            {sending ? "Đang gửi bài viết..." : "Gửi bài viết"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostForm;
