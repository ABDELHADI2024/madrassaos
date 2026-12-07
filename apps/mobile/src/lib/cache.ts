/**
 * Isolated per-user, per-school in-memory cache for mobile resilience on weak networks.
 * Strictly partitioned by userId + schoolId and wiped completely on logout or account switch.
 */
interface CacheEntry<T> {
  data: T;
  storedAt: number;
}

export class MobileIsolatedCache {
  private readonly store = new Map<string, CacheEntry<unknown>>();
  private activeUserId: string | null = null;

  private buildKey(userId: string, schoolId: string, scopeKey: string): string {
    return `${userId}::${schoolId}::${scopeKey}`;
  }

  public setActiveUser(userId: string | null): void {
    if (this.activeUserId !== userId) {
      this.store.clear();
      this.activeUserId = userId;
    }
  }

  public get<T>(userId: string, schoolId: string, scopeKey: string, maxAgeMs = 5 * 60 * 1000): T | null {
    if (this.activeUserId !== userId) {
      return null;
    }
    const entry = this.store.get(this.buildKey(userId, schoolId, scopeKey));
    if (!entry) return null;
    if (Date.now() - entry.storedAt > maxAgeMs) {
      this.store.delete(this.buildKey(userId, schoolId, scopeKey));
      return null;
    }
    return entry.data as T;
  }

  public set<T>(userId: string, schoolId: string, scopeKey: string, data: T): void {
    if (this.activeUserId !== userId) {
      this.store.clear();
      this.activeUserId = userId;
    }
    this.store.set(this.buildKey(userId, schoolId, scopeKey), {
      data,
      storedAt: Date.now(),
    });
  }

  public clearAll(): void {
    this.store.clear();
    this.activeUserId = null;
  }

  public size(): number {
    return this.store.size;
  }
}

export const mobileCache = new MobileIsolatedCache();
