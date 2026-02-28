import { describe, it, expect, vi, beforeEach } from 'vitest'
import { productionService, type ProductionSuggestionDTO } from '../productionService'
import api from '../api'

vi.mock('../api')

describe('productionService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getSuggestion', () => {
    it('deve chamar GET /production/suggestion', async () => {
      const mockSuggestions: ProductionSuggestionDTO[] = [
        {
          productName: 'Cadeira',
          quantityToBuild: 10,
          unitPrice: 150.0,
          totalValue: 1500.0,
        },
        {
          productName: 'Mesa',
          quantityToBuild: 5,
          unitPrice: 300.0,
          totalValue: 1500.0,
        },
      ]
      vi.mocked(api.get).mockResolvedValue({ data: mockSuggestions })

      const result = await productionService.getSuggestion()

      expect(api.get).toHaveBeenCalledWith('/production/suggestion')
      expect(result.data).toEqual(mockSuggestions)
      expect(result.data).toHaveLength(2)
    })

    it('deve retornar lista vazia quando não há sugestões', async () => {
      vi.mocked(api.get).mockResolvedValue({ data: [] })

      const result = await productionService.getSuggestion()

      expect(result.data).toEqual([])
    })
  })
})
