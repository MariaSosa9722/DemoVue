import { api } from "./api";

export interface EntrenadorDTO {
  id: number
  nombre: string
  apellidosPaterno: string
  apellidosMaterno: string
  fechaVencimiento: string
  saldo: number
  isDeleted: boolean
  appUser: string
}

export const entrenadoresService = {

  async getAll(): Promise<EntrenadorDTO[]> {
    const response = await api.get("/Entrenador")
    return response.data.data
  },

  async getById(id: number): Promise<EntrenadorDTO> {
    const response = await api.get(`/Entrenador/${id}`)
    return response.data.data
  },

  async create(entrenador: Partial<EntrenadorDTO>) {
    const response = await api.post("/Entrenador", entrenador)
    return response.data
  },

  async update(id: number, entrenador: Partial<EntrenadorDTO>) {
    const response = await api.put(`/Entrenador/${id}`, entrenador)
    return response.data
  },

  async remove(id: number) {
    const response = await api.delete(`/Entrenador/${id}`)
    return response.data
  }
}