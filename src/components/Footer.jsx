import { useRef, useState } from "react";

function Footer() {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setNotice("Vui lòng nhập góp ý trước khi gửi.");
      return;
    }

    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>Letters Social</strong>
          <span>© 2026 · Môn Ứng dụng Web</span>
        </div>

        <form onSubmit={handleFeedbackSubmit} className="footer-form">
          <input
            ref={feedbackRef}
            type="text"
            placeholder="Gửi góp ý nhanh cho lớp học..."
          />
          <button type="submit" className="btn-ink">
            Gửi góp ý
          </button>
        </form>
      </div>
      {notice && <p className="footer-notice">{notice}</p>}
    </footer>
  );
}

export default Footer;
