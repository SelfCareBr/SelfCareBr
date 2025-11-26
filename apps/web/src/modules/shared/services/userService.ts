import { api } from './apiClient'
export type UserDTO = { id: string; name: string; email: string }
export const userService = {
  list(params: { page?: number; perPage?: number } = {}) {
    return api.get<{ data: UserDTO[]; total: number }>('/users', { params }).then((r) => r.data)
  },
  show(id: string) {
    return api.get<UserDTO>(`/users/${id}`).then((r) => r.data)
  },
  create(data: { name: string; email: string; password: string }) {
    return api.post<{ id: string }>('/users', data).then((r) => r.data)
  },
  update(id: string, data: Partial<{ name: string; email: string; password: string }>) {
    return api.put(`/users/${id}`, data).then((r) => r.data)
  },
  remove(id: string) {
    return api.delete(`/users/${id}`).then((r) => r.data)
  },
}
