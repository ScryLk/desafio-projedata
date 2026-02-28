import { describe, it, expect, vi, beforeEach } from 'vitest'
import { rawMaterialService, type RawMaterialDTO } from '../rawMaterialService'
import api from '../api'

vi.mock('../api')

describe('rawMaterialService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const mockMaterial: RawMaterialDTO = {
    id: '1',
    code: 'MP-001',
    name: 'Madeira',
    stockQuantity: 100,
  }

  describe('getAll', () => {
    it('deve chamar GET /raw-materials', async () => {
      vi.mocked(api.get).mockResolvedValue({ data: [mockMaterial] })

      const result = await rawMaterialService.getAll()

      expect(api.get).toHaveBeenCalledWith('/raw-materials')
      expect(result.data).toEqual([mockMaterial])
    })
  })

  describe('getById', () => {
    it('deve chamar GET /raw-materials/:id', async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockMaterial })

      const result = await rawMaterialService.getById('1')

      expect(api.get).toHaveBeenCalledWith('/raw-materials/1')
      expect(result.data).toEqual(mockMaterial)
    })
  })

  describe('create', () => {
    it('deve chamar POST /raw-materials com os dados da matéria-prima', async () => {
      const newMaterial: RawMaterialDTO = {
        code: 'MP-002',
        name: 'Aço',
        stockQuantity: 50,
      }
      vi.mocked(api.post).mockResolvedValue({ data: { ...newMaterial, id: '2' } })

      const result = await rawMaterialService.create(newMaterial)

      expect(api.post).toHaveBeenCalledWith('/raw-materials', newMaterial)
      expect(result.data.id).toBe('2')
    })
  })
})
