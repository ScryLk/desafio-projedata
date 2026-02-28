import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import ProductsView from '../ProductsView.vue'
import { productService } from '../../services/productService'
import { rawMaterialService } from '../../services/rawMaterialService'
import { createTestI18n } from '../../test-helpers/i18n'

vi.mock('../../services/productService')
vi.mock('../../services/rawMaterialService')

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
  return mount(ProductsView, {
    global: {
      plugins: [router, createTestI18n()],
    },
  })
}

describe('ProductsView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve exibir loading ao montar', () => {
    vi.mocked(productService.getAll).mockReturnValue(new Promise(() => {}))
    vi.mocked(rawMaterialService.getAll).mockReturnValue(new Promise(() => {}))

    const wrapper = mountView()
    expect(wrapper.find('.animate-spin').exists()).toBe(true)
  })

  it('deve exibir lista de produtos após carregar', async () => {
    vi.mocked(productService.getAll).mockResolvedValue({
      data: [
        {
          id: '1',
          code: 'PROD-001',
          name: 'Cadeira',
          price: 150,
          compositions: [{ rawMaterialId: '10', rawMaterialName: 'Madeira', quantityRequired: 5 }],
        },
      ],
    } as any)
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('PROD-001')
    expect(wrapper.text()).toContain('Cadeira')
    expect(wrapper.text()).toContain('150.00')
  })

  it('deve exibir mensagem quando não há produtos', async () => {
    vi.mocked(productService.getAll).mockResolvedValue({ data: [] } as any)
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Nenhum produto cadastrado')
  })

  it('deve exibir erro quando o fetch falha', async () => {
    vi.mocked(productService.getAll).mockRejectedValue(new Error('Network error'))
    vi.mocked(rawMaterialService.getAll).mockRejectedValue(new Error('Network error'))

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Erro ao carregar produtos')
  })

  it('deve abrir modal ao clicar em "Novo Produto"', async () => {
    vi.mocked(productService.getAll).mockResolvedValue({ data: [] } as any)
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    await wrapper.find('button').trigger('click')

    expect(wrapper.text()).toContain('Novo Produto')
    expect(wrapper.find('input[placeholder="Ex: PROD-001"]').exists()).toBe(true)
  })

  it('deve validar formulário ao submeter sem dados', async () => {
    vi.mocked(productService.getAll).mockResolvedValue({ data: [] } as any)
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    // Abre o modal
    await wrapper.find('button').trigger('click')

    // Clica em salvar sem preencher
    const buttons = wrapper.findAll('button')
    const saveButton = buttons.find(b => b.text() === 'Salvar Produto')!
    await saveButton.trigger('click')

    expect(wrapper.text()).toContain('Preencha código, nome e um preço válido')
  })

  it('deve exibir contagem de produtos no footer', async () => {
    vi.mocked(productService.getAll).mockResolvedValue({
      data: [
        { id: '1', code: 'P1', name: 'Produto 1', price: 10, compositions: [] },
        { id: '2', code: 'P2', name: 'Produto 2', price: 20, compositions: [] },
      ],
    } as any)
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('2 produto(s) cadastrado(s)')
  })
})
