import { afterEach, describe, expect, it } from 'vitest'
import {
  readStorage,
  removeStorage,
  writeStorage,
} from '../src/services/storage'

describe('versioned storage', () => {
  afterEach(() => localStorage.clear())

  it('writes and reads versioned data', () => {
    writeStorage('test-list', [{ id: '1' }])
    expect(readStorage('test-list', [])).toEqual([{ id: '1' }])
  })

  it('falls back to seed data for corrupted storage', () => {
    localStorage.setItem('hireflow:v1:test-list', '{bad-json')
    expect(readStorage('test-list', [{ id: 'seed' }])).toEqual([{ id: 'seed' }])
  })

  it('falls back for a mismatched or invalid envelope', () => {
    localStorage.setItem(
      'hireflow:v1:test-list',
      JSON.stringify({ version: 999, data: null }),
    )
    expect(readStorage('test-list', 'seed')).toBe('seed')
  })

  it('removes stored values', () => {
    writeStorage('test-list', [{ id: '1' }])
    removeStorage('test-list')
    expect(readStorage('test-list', [])).toEqual([])
  })
})
