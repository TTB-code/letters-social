function Header({
  searchQuery,
  onSearchChange,
  onReloadFromApi,
  reloading,
  onResetSampleData,
}) {
  const todayLabel = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <header className="masthead">
      <div className="masthead-top-rule">
        <div className="masthead-inner masthead-meta">
          <span>SỐ 04 · ỨNG DỤNG WEB</span>
          <span>{todayLabel.toUpperCase()}</span>
        </div>
      </div>

      <div className="masthead-inner masthead-main">
        <div className="masthead-brand">
          <h1 className="masthead-title">Letters Social</h1>
          <p className="masthead-subtitle">
            Nhật báo chia sẻ kiến thức & ghi chú học tập
          </p>
        </div>

        <div className="masthead-tools">
          <div className="masthead-search">
            <label htmlFor="search-input" className="sr-only">
              Tìm kiếm bài viết
            </label>
            <input
              id="search-input"
              type="search"
              placeholder="Tìm bài viết hoặc tác giả..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="btn-outline"
            onClick={onReloadFromApi}
            disabled={reloading}
          >
            {reloading ? "Đang tải..." : "Tải lại từ API"}
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onResetSampleData}
          >
            Khôi phục mẫu
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
