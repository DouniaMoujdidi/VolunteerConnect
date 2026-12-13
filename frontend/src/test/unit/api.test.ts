import type { InternalAxiosRequestConfig } from 'axios'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AUTH_TOKEN_STORAGE_KEY, api } from '@/services/api'

describe('client HTTP', () => {
  const originalAdapter = api.defaults.adapter
  let captured: InternalAxiosRequestConfig | undefined

  beforeEach(() => {
    sessionStorage.clear()
    captured = undefined
    api.defaults.adapter = async (config) => {
      captured = config
      return {
        data: null,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      }
    }
  })

  afterEach(() => {
    api.defaults.adapter = originalAdapter
    sessionStorage.clear()
  })

  it('ajoute le token Bearer lorsque la session contient un token', async () => {
    sessionStorage.setItem(AUTH_TOKEN_STORAGE_KEY, 'mon-token')

    await api.get('/ping')

    expect(captured?.headers.Authorization).toBe('Bearer mon-token')
  })

  it('n’ajoute pas d’en-tête Authorization sans token', async () => {
    await api.get('/ping')

    expect(captured?.headers.Authorization).toBeUndefined()
  })
})
