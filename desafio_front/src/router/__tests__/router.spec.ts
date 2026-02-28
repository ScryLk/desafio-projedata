import { describe, it, expect } from 'vitest'
import router from '../index'

describe('Router', () => {
  it('deve ter 3 rotas configuradas', () => {
    expect(router.getRoutes()).toHaveLength(3)
  })

  it('deve ter rota para produtos em "/"', () => {
    const route = router.getRoutes().find(r => r.path === '/')
    expect(route).toBeDefined()
    expect(route!.name).toBe('products')
  })

  it('deve ter rota para matérias-primas em "/materias-primas"', () => {
    const route = router.getRoutes().find(r => r.path === '/materias-primas')
    expect(route).toBeDefined()
    expect(route!.name).toBe('rawMaterials')
  })

  it('deve ter rota para otimização em "/otimizacao"', () => {
    const route = router.getRoutes().find(r => r.path === '/otimizacao')
    expect(route).toBeDefined()
    expect(route!.name).toBe('productionOptimization')
  })

  it('deve usar history mode (web history)', () => {
    // createWebHistory produz o history mode do Vue Router
    expect(router.options.history).toBeDefined()
  })
})
