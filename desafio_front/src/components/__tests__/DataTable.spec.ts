import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DataTable from '../DataTable.vue'

describe('DataTable', () => {
  const headers = ['Código', 'Nome', 'Preço']
  const items = [
    { code: 'PROD-001', name: 'Cadeira', price: 'R$ 150,00' },
    { code: 'PROD-002', name: 'Mesa', price: 'R$ 300,00' },
  ]

  it('deve renderizar os cabeçalhos corretamente', () => {
    const wrapper = mount(DataTable, {
      props: { headers, items },
    })

    const ths = wrapper.findAll('th')
    expect(ths).toHaveLength(3)
    expect(ths[0]!.text()).toBe('Código')
    expect(ths[1]!.text()).toBe('Nome')
    expect(ths[2]!.text()).toBe('Preço')
  })

  it('deve renderizar as linhas de dados', () => {
    const wrapper = mount(DataTable, {
      props: { headers, items },
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows).toHaveLength(2)
  })

  it('deve exibir os valores das células corretamente', () => {
    const wrapper = mount(DataTable, {
      props: { headers, items },
    })

    const cells = wrapper.findAll('tbody td')
    expect(cells[0]!.text()).toBe('PROD-001')
    expect(cells[1]!.text()).toBe('Cadeira')
    expect(cells[2]!.text()).toBe('R$ 150,00')
  })

  it('deve renderizar tabela vazia quando não há items', () => {
    const wrapper = mount(DataTable, {
      props: { headers, items: [] },
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows).toHaveLength(0)
  })

  it('deve renderizar a estrutura HTML correta', () => {
    const wrapper = mount(DataTable, {
      props: { headers, items },
    })

    expect(wrapper.find('table').exists()).toBe(true)
    expect(wrapper.find('thead').exists()).toBe(true)
    expect(wrapper.find('tbody').exists()).toBe(true)
  })
})
