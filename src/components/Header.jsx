function Header({ searchQuery, onSearchChange, postCount, onResetSampleData }) {
  return (
    <header className="fb-navbar">
      <div className="fb-navbar-inner">
        <div className="fb-brand">
          <div className="fb-logo" aria-hidden="true">
            L
          </div>
          <div className="fb-brand-text">
            <h1>Letters Social</h1>
            <span>Bảng tin lớp Ứng dụng Web · {postCount} bài</span>
          </div>
        </div>

        <div className="fb-search-wrap">
          <svg
            className="fb-search-icon"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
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
        </div>

        <button
          type="button"
          className="fb-nav-reset-btn"
          onClick={onResetSampleData}
          title="Khôi phục dữ liệu mẫu"
        >
          Khôi phục mẫu
        </button>
      </div>
    </header>
  );
}

export default Header;
