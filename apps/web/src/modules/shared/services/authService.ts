import { api } from './apiClient'
export const authService = {
  async login(data: { email: string; password: string }): Promise<{ accessToken: string }> {
    const res = await api.post('/auth/login', data)
    return res.data
  },
  async register(data: { name: string; email: string; password: string }): Promise<{ id: string }> {
    const res = await api.post('/auth/register', data)
    return res.data
  },
  async me(): Promise<{ id: string; name: string; email: string }> {
    const res = await api.get('/auth/me')
    return res.data
  },
}
