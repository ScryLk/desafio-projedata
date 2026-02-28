import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import RawMaterialsView from '../RawMaterialsView.vue'
import { rawMaterialService } from '../../services/rawMaterialService'
import { createTestI18n } from '../../test-helpers/i18n'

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
  return mount(RawMaterialsView, {
    global: {
      plugins: [router, createTestI18n()],
    },
  })
}

describe('RawMaterialsView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve exibir loading ao montar', () => {
    vi.mocked(rawMaterialService.getAll).mockReturnValue(new Promise(() => {}))

    const wrapper = mountView()
    expect(wrapper.find('.animate-spin').exists()).toBe(true)
  })

  it('deve exibir lista de matérias-primas', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({
      data: [
        { id: '1', code: 'MP-001', name: 'Madeira', stockQuantity: 100 },
        { id: '2', code: 'MP-002', name: 'Aço', stockQuantity: 50 },
      ],
    } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('MP-001')
    expect(wrapper.text()).toContain('Madeira')
    expect(wrapper.text()).toContain('100')
    expect(wrapper.text()).toContain('MP-002')
    expect(wrapper.text()).toContain('Aço')
  })

  it('deve exibir mensagem quando não há matérias-primas', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Nenhuma matéria-prima cadastrada')
  })

  it('deve exibir erro quando o fetch falha', async () => {
    vi.mocked(rawMaterialService.getAll).mockRejectedValue(new Error('Erro'))

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('Erro ao carregar matérias-primas')
  })

  it('deve abrir modal ao clicar em "Nova Matéria-Prima"', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    await wrapper.find('button').trigger('click')

    expect(wrapper.text()).toContain('Nova Matéria-Prima')
    expect(wrapper.find('input[placeholder="Ex: MP-001"]').exists()).toBe(true)
  })

  it('deve validar formulário - código e nome obrigatórios', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    await wrapper.find('button').trigger('click')

    const saveBtn = wrapper.findAll('button').find(b => b.text() === 'Salvar')!
    await saveBtn.trigger('click')

    expect(wrapper.text()).toContain('Preencha código e nome')
  })

  it('deve exibir contagem de matérias-primas no footer', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({
      data: [
        { id: '1', code: 'MP-001', name: 'Madeira', stockQuantity: 100 },
      ],
    } as any)

    const wrapper = mountView()
    await flushPromises()

    expect(wrapper.text()).toContain('1 matéria(s)-prima(s) cadastrada(s)')
  })

  it('deve fechar modal ao clicar em "Cancelar"', async () => {
    vi.mocked(rawMaterialService.getAll).mockResolvedValue({ data: [] } as any)

    const wrapper = mountView()
    await flushPromises()

    // Abre modal
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('input[placeholder="Ex: MP-001"]').exists()).toBe(true)

    // Cancela
    const cancelBtn = wrapper.findAll('button').find(b => b.text() === 'Cancelar')!
    await cancelBtn.trigger('click')

    expect(wrapper.find('input[placeholder="Ex: MP-001"]').exists()).toBe(false)
  })
})
