enum CacheType {
  local = 'local',
  session = 'session'
}

class MyCache {
  storage: Storage;

  constructor(type: CacheType) {
    this.storage = type === CacheType.local ? localStorage : sessionStorage;
  }

  getItem(key: string) {
    const value = this.storage.getItem(key);
    if (value) {
      return JSON.parse(value)
    }
  }

  setCache(key: string, value: any) {
    this.storage.setItem(key, JSON.stringify(value));
  }

  deleteCache(key: string) {
    this.storage.deleteItem(key);
  }

  clearCache() {
    this.storage.clear();
  }
}

export const localCache = new MyCache(CacheType.local);
export const sessionCache = new MyCache(CacheType.session);