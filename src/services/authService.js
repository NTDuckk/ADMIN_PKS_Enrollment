async function request(path, { body, signal } = {}) {
  const response = await fetch(`/api/auth/admin/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
    signal,
  }).catch((error) => {
    if (signal?.aborted) throw error;
    throw new Error('Không kết nối được với máy chủ. Vui lòng thử lại.');
  });

  if (response.status === 204) return undefined;
  if (path === 'me' && response.status === 401) return { user: null };
  if (path === 'logout' && response.status === 401) return undefined;
  if (response.status === 404) {
    throw new Error('API Enrollment chưa có đường dẫn quản trị. Kiểm tra địa chỉ API hoặc khởi động lại API với mã nguồn hiện tại.');
  }
  if (!response.headers.get('Content-Type')?.includes('application/json')) {
    throw new Error('Không nhận được phản hồi từ API. Vui lòng thử lại.');
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
  return data;
}

export default {
  login: (credentials) => request('login', { body: credentials }),
  getSession: (signal) => request('me', { signal }),
  logout: () => request('logout', { body: {} }),
};
