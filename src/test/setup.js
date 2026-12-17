import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'

// In-memory storage for tests, so the result doesn't depend on the Node version
class MemoryStorage {
  #items = new Map()
  getItem(key) {
    return this.#items.has(key) ? this.#items.get(key) : null
  }
  setItem(key, value) {
    this.#items.set(key, String(value))
  }
  removeItem(key) {
    this.#items.delete(key)
  }
  clear() {
    this.#items.clear()
  }
}

// Storage is replaced too, because one test spies on Storage.prototype.setItem
for (const [name, value] of [['Storage', MemoryStorage], ['localStorage', new MemoryStorage()]]) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true })
}

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
