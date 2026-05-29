import axios, { type AxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/authStore'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth()
    }
    return Promise.reject(error)
  },
)

/** Orval mutator — unwraps response data */
export const customInstance = <T>(
  urlOrConfig: string | AxiosRequestConfig,
  config?: AxiosRequestConfig | RequestInit,
): Promise<T> => {
  const requestConfig: AxiosRequestConfig =
    typeof urlOrConfig === 'string'
      ? { url: urlOrConfig, ...(config as AxiosRequestConfig) }
      : urlOrConfig
  return api(requestConfig).then(({ data }) => data as T)
}
