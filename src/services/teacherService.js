import adminRequest from './adminRequest';

export default {
  async list(signal) {
    const { teachers } = await adminRequest('/teachers', { signal });
    return teachers;
  },
  create: (teacher) => adminRequest('/teachers', { method: 'POST', body: teacher }),
};
