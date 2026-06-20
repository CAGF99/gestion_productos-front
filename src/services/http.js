import axios from 'axios'
import { useToastStore } from '@/stores/toast'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
})

function resolveErrorMessage(error) {
  if (!error.response) {
    return error.code === 'ECONNABORTED'
      ? 'La solicitud tardó demasiado en responder. Intenta nuevamente.'
      : 'No se pudo conectar con el servidor. Verifica tu conexión a internet.'
  }

  const { status, data } = error.response
  const backendMessage = data?.message || data?.error

  switch (status) {
    case 400:
      return backendMessage || 'Solicitud inválida.'
    case 401:
      return backendMessage || 'No autorizado. Inicia sesión nuevamente.'
    case 403:
      return backendMessage || 'No tienes permisos para realizar esta acción.'
    case 404:
      return backendMessage || 'El recurso solicitado no existe.'
    case 422:
      return backendMessage || 'Los datos enviados no son válidos.'
    default:
      if (status >= 500) return backendMessage || 'Error interno del servidor. Intenta más tarde.'
      return backendMessage || `Ocurrió un error (${status}).`
  }
}

http.interceptors.response.use(
  (response) => response,
  (error) => {
    error.friendlyMessage = resolveErrorMessage(error)
    useToastStore().error(error.friendlyMessage)
    return Promise.reject(error)
  },
)

export default http
