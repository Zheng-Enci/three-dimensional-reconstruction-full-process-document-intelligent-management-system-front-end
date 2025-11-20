import { authApi } from '../config'

export const login = (studentId: string, password: string) => {
  return authApi.post('/login', { studentId, password })
}

export const register = (name: string, studentId: string, password: string) => {
  return authApi.post('/register', { name, studentId, password })
}

export const verifyToken = (token: string) => {
  return authApi.post(`/validation-token?token=${token}`)
}

export const getStudentDatabaseId = (token: string) => {
  return authApi.get(`/get-student-database-table-id?token=${token}`)
}


