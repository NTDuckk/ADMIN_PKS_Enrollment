import adminRequest from './adminRequest';

const request = (path, options) => adminRequest(`/courses${path}`, options);

const coursePath = (id) => `/${encodeURIComponent(id)}`;

export default {
  list({ search, subjectId }, signal) {
    const query = new URLSearchParams();
    if (search.trim()) query.set('q', search.trim());
    if (subjectId) query.set('subjectId', subjectId);
    return request(query.size ? `?${query}` : '', { signal });
  },
  options: (signal) => request('/options', { signal }),
  create: (course) => request('', { method: 'POST', body: course }),
  update: (id, course) => request(coursePath(id), { method: 'PUT', body: course }),
  setHidden: (id, hidden) => request(`${coursePath(id)}/visibility`, { method: 'PATCH', body: { hidden } }),
  remove: (id) => request(coursePath(id), { method: 'DELETE' }),
  enrollments: (id, signal) => request(`${coursePath(id)}/enrollments`, { signal }),
};
