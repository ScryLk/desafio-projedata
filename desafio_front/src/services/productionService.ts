import api from './api'

export interface ProductionSuggestionDTO {
  productName: string
  quantityToBuild: number
  unitPrice: number
  totalValue: number
}

export const productionService = {
  getSuggestion() {
    return api.get<ProductionSuggestionDTO[]>('/production/suggestion')
  },
}
