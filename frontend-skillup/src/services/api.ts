export const API_ENDPOINTS = {
  auth: {
    register: '/api/auth/register',
    login: '/api/auth/login',
    me: '/api/auth/me',
  },
  skills: {
    base: '/api/skills',
    byId: (id: number) => `/api/skills/${id}`,
  },
} as const;
