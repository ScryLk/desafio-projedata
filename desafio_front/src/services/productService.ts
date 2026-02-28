import api from './api'

export interface ProductCompositionDTO {
  rawMaterialId: string
  rawMaterialName?: string
  quantityRequired: number
}

export interface ProductDTO {
  id?: string
  code: string
  name: string
  price: number
  compositions: ProductCompositionDTO[]
}

export const productService = {
  getAll() {
    return api.get<ProductDTO[]>('/products')
  },

  getById(id: string) {
    return api.get<ProductDTO>(`/products/${id}`)
  },

  create(product: ProductDTO) {
    return api.post<ProductDTO>('/products', product)
  },

  delete(id: string) {
    return api.delete(`/products/${id}`)
  },
}
