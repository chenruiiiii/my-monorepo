enum CacheType {
  local = 'local',
  session = 'session',
}

class MyCache {
  storage: Storage

  constructor(type: CacheType) {
    this.storage = type === CacheType.local ? localStorage : sessionStorage
  }

  getOne(key: string) {
    const value = this.storage.getItem(key)
    if (value) {
      return JSON.parse(value)
    }
    return null
  }

  setOne(key: string, value: any) {
    this.storage.setItem(key, JSON.stringify(value))
  }

  deleteOne(key: string) {
    this.storage.removeItem(key)
  }

  clearOnes() {
    this.storage.clear()
  }
}

export const localCache = new MyCache(CacheType.local)
export const sessionCache = new MyCache(CacheType.session)
