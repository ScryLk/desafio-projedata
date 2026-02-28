import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import ProductionOptimizationView from '../ProductionOptimizationView.vue'
import { productionService } from '../../services/productionService'
import { createTestI18n } from '../../test-helpers/i18n'

vi.mock('../../services/productionService')

const stub = { template: '<div />' }
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: stub },
    { path: '/materias-primas', component: stub },
    { path: '/otimizacao', component: stub },
  ],
})

function mountView() {
  return mount(ProductionOptimizationView, {
    global: {
      plugins: [router, createTestI18n()],
    },
  })
}

describe('ProductionOptimizationView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve exibir loading ao montar', () => {
    vi.mocked(productionService.getSuggestion).mockReturnValue(new Promise(() => {}))

    const wrapper = mountView()
    expect(wrapper.find('.animate-spin').exists()).toBe(true)
  })

  it('deve exibir sugestões de produção', async () => {
    vi.mocked(productionService.getSuggestion).mockResolvedValue({
      data: [
        { productName: 'Cadeira', quantityToBuild: 10, unitPrice: 150, totalValue: 1500 },
        { productName: 'Mesa', quantityToBuild: 5, unitPrice: 300, totalValue: 1500 },
      ],
    } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Cadeira')
    expect(wrapper.text()).toContain('10')
    expect(wrapper.text()).toContain('150.00')
    expect(wrapper.text()).toContain('Mesa')
  })

  it('deve calcular receita total estimada', async () => {
    vi.mocked(productionService.getSuggestion).mockResolvedValue({
      data: [
        { productName: 'Cadeira', quantityToBuild: 10, unitPrice: 150, totalValue: 1500 },
        { productName: 'Mesa', quantityToBuild: 5, unitPrice: 300, totalValue: 1500 },
      ],
    } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('3000.00')
    expect(wrapper.text()).toContain('Receita Total Estimada')
  })

  it('deve exibir mensagem quando não há sugestões', async () => {
    vi.mocked(productionService.getSuggestion).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Nenhuma sugestão de produção disponível')
  })

  it('deve exibir erro com botão de retry quando o fetch falha', async () => {
    vi.mocked(productionService.getSuggestion).mockRejectedValue(new Error('Erro'))

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Erro ao carregar sugestão de produção')
    expect(wrapper.text()).toContain('Tentar novamente')
  })

  it('deve tentar novamente ao clicar em "Tentar novamente"', async () => {
    vi.mocked(productionService.getSuggestion).mockRejectedValueOnce(new Error('Erro'))

    const wrapper = mountView()
    await flushPromises()

    vi.mocked(productionService.getSuggestion).mockResolvedValue({
      data: [{ productName: 'Cadeira', quantityToBuild: 10, unitPrice: 150, totalValue: 1500 }],
    } as any)

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(productionService.getSuggestion).toHaveBeenCalledTimes(2)
    expect(wrapper.text()).toContain('Cadeira')
  })

  it('deve exibir detalhes da estratégia', async () => {
    vi.mocked(productionService.getSuggestion).mockResolvedValue({
      data: [{ productName: 'Cadeira', quantityToBuild: 10, unitPrice: 150, totalValue: 1500 }],
    } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Detalhes da Estratégia')
    expect(wrapper.text()).toContain('Prioriza produtos com maior valor unitário')
  })
})
