const API_URL = "https://jsonplaceholder.typicode.com/posts";

function formatApiTime(index) {
  const hour = String(8 + index).padStart(2, "0");
  return `${hour}:00`;
}

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) {
    throw new Error("Không tải được bài viết từ API");
  }

  const data = await response.json();

  // Ánh xạ dữ liệu JSONPlaceholder về đúng cấu trúc PostCard hiện tại
  return data.map((item, index) => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    topic: "Chia sẻ học tập",
    time: formatApiTime(index),
    content: item.body,
    likes: 0,
    dislikes: 0,
    userReaction: null,
    comments: [],
    source: "api",
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Gửi bài viết lên API thất bại");
  }

  return response.json();
}
