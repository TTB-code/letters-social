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
        <p className="footer-copy">© 2026 Letters Social Mini · Lớp Ứng dụng Web</p>
        <form onSubmit={handleFeedbackSubmit} className="footer-form">
          <input
            ref={feedbackRef}
            type="text"
            placeholder="Góp ý nhanh cho lớp học..."
          />
          <button type="submit">Gửi góp ý</button>
        </form>
        {notice && <p className="footer-notice">{notice}</p>}
      </div>
    </footer>
  );
}

export default Footer;
