const endpoint = '/api/auth/admin';

export default async function adminRequest(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(`${endpoint}${path}`, {
    method,
    credentials: 'same-origin',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  }).catch((error) => {
    if (signal?.aborted) throw error;
    throw new Error('Không kết nối được với máy chủ. Vui lòng thử lại.');
  });

  if (response.status === 204) return undefined;
  if (response.status === 401) throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Không nhận được phản hồi từ API. Vui lòng thử lại.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Không xử lý được yêu cầu.');
  return data;
}
