import adminRequest from './adminRequest';

export default {
  async list(signal) {
    const { subjects } = await adminRequest('/subjects', { signal });
    return subjects;
  },
  create: (subject) => adminRequest('/subjects', { method: 'POST', body: subject }),
};
