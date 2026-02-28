import { describe, it, expect, vi, beforeEach } from 'vitest'
import { productService, type ProductDTO } from '../productService'
import api from '../api'

vi.mock('../api')

describe('productService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const mockProduct: ProductDTO = {
    id: '1',
    code: 'PROD-001',
    name: 'Cadeira',
    price: 150.0,
    compositions: [
      { rawMaterialId: '10', rawMaterialName: 'Madeira', quantityRequired: 5 },
    ],
  }

  describe('getAll', () => {
    it('deve chamar GET /products', async () => {
      vi.mocked(api.get).mockResolvedValue({ data: [mockProduct] })

      const result = await productService.getAll()

      expect(api.get).toHaveBeenCalledWith('/products')
      expect(result.data).toEqual([mockProduct])
    })
  })

  describe('getById', () => {
    it('deve chamar GET /products/:id', async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockProduct })

      const result = await productService.getById('1')

      expect(api.get).toHaveBeenCalledWith('/products/1')
      expect(result.data).toEqual(mockProduct)
    })
  })

  describe('create', () => {
    it('deve chamar POST /products com os dados do produto', async () => {
      const newProduct: ProductDTO = {
        code: 'PROD-002',
        name: 'Mesa',
        price: 300.0,
        compositions: [],
      }
      vi.mocked(api.post).mockResolvedValue({ data: { ...newProduct, id: '2' } })

      const result = await productService.create(newProduct)

      expect(api.post).toHaveBeenCalledWith('/products', newProduct)
      expect(result.data.id).toBe('2')
    })
  })

  describe('delete', () => {
    it('deve chamar DELETE /products/:id', async () => {
      vi.mocked(api.delete).mockResolvedValue({ data: null })

      await productService.delete('1')

      expect(api.delete).toHaveBeenCalledWith('/products/1')
    })
  })
})
