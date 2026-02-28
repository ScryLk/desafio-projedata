import api from './api'

export interface RawMaterialDTO {
  id?: string
  code: string
  name: string
  stockQuantity: number
}

export const rawMaterialService = {
  getAll() {
    return api.get<RawMaterialDTO[]>('/raw-materials')
  },

  getById(id: string) {
    return api.get<RawMaterialDTO>(`/raw-materials/${id}`)
  },

  create(material: RawMaterialDTO) {
    return api.post<RawMaterialDTO>('/raw-materials', material)
  },
}
