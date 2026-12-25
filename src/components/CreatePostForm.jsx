import { useState } from "react";

const MAX_CONTENT_LENGTH = 250;

// Hàm khử trùng và chuẩn hóa chuỗi đầu vào
function sanitizeText(rawText) {
  return rawText
    .replace(/<[^>]*>/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function CreatePostForm({ onAddPost, sending = false }) {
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
          <button type="submit" className="btn-ink" disabled={sending}>
            {sending ? "Đang gửi bài viết..." : "Gửi bài viết"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostForm;
