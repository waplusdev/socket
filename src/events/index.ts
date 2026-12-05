/** Typed event bus for composing message, delivery, and lifecycle features. */

export type EventMap = object

type Listener<T> = (payload: T) => void | Promise<void>

export class TypedEventBus<Events extends object> {
  private readonly listeners = new Map<keyof Events, Set<Listener<unknown>>>()

  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void {
    const bucket = this.listeners.get(event) || new Set<Listener<unknown>>()
    bucket.add(listener as Listener<unknown>)
    this.listeners.set(event, bucket)
    return () => bucket.delete(listener as Listener<unknown>)
  }

  off<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    this.listeners.get(event)?.delete(listener as Listener<unknown>)
  }

  async emit<K extends keyof Events>(event: K, payload: Events[K]): Promise<void> {
    const bucket = this.listeners.get(event)
    if (!bucket) return
    await Promise.all([...bucket].map(listener => listener(payload)))
  }

  clear(): void {
    this.listeners.clear()
  }
}
