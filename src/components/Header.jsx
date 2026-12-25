function Header({
  searchQuery,
  onSearchChange,
  onReloadFromApi,
  reloading,
  onResetSampleData,
  onToggleForm,
  showForm,
}) {
  return (
    <header className="topbar">
      <div className="topbar-logo-col">
        <span className="brand-wordmark">LETTERS</span>
      </div>

      <div className="topbar-center-col">
        <div className="topbar-search">
          <label htmlFor="search-input" className="sr-only">
            Tìm kiếm bài viết
          </label>
          <input
            id="search-input"
            type="search"
            placeholder="Tìm bài viết, tác giả..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <svg
            className="topbar-search-icon"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.5" />
            <path d="M13.5 13.5L17 17" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="topbar-actions-col">
        <button
          type="button"
          className="topbar-pill-btn"
          onClick={onReloadFromApi}
          disabled={reloading}
          title="Tải lại từ API"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path
              d="M4 10a6 6 0 111.76 4.24M4 10V6.5M4 10h3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{reloading ? "Đang tải..." : "Tải API"}</span>
        </button>

        <button
          type="button"
          className="topbar-icon-btn"
          onClick={onResetSampleData}
          title="Khôi phục dữ liệu mẫu"
          aria-label="Khôi phục dữ liệu mẫu"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path
              d="M3.5 7.5h13M5.5 7.5v8a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5v-8M8 4.5h4a1 1 0 011 1v2H7v-2a1 1 0 011-1z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className={`topbar-create-btn ${showForm ? "active" : ""}`}
          onClick={onToggleForm}
          title={showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          aria-label={showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {showForm ? (
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            ) : (
              <path d="M10 4.5v11M4.5 10h11" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <div className="topbar-avatar" title="Sinh viên Ứng dụng Web">
          TB
        </div>
      </div>
    </header>
  );
}

export default Header;
