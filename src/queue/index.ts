/** Small concurrency-limited queue for safe outbound message delivery. */

export interface QueueOptions {
  concurrency?: number
  intervalMs?: number
}

interface Job<T> {
  run: () => Promise<T>
  resolve: (value: T) => void
  reject: (reason: unknown) => void
}

export class DeliveryQueue {
  private readonly pending: Job<unknown>[] = []
  private active = 0
  private lastStarted = 0
  private readonly concurrency: number
  private readonly intervalMs: number
  private draining = false

  constructor(options: QueueOptions = {}) {
    this.concurrency = Math.max(1, options.concurrency ?? 2)
    this.intervalMs = Math.max(0, options.intervalMs ?? 0)
  }

  add<T>(run: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      this.pending.push({
        run,
        resolve: resolve as (value: unknown) => void,
        reject,
      })
      void this.drain()
    })
  }

  get size(): number {
    return this.pending.length
  }

  get running(): number {
    return this.active
  }

  private async drain(): Promise<void> {
    if (this.draining) return
    this.draining = true

    try {
      while (this.active < this.concurrency && this.pending.length > 0) {
        const wait = this.intervalMs - (Date.now() - this.lastStarted)
        if (wait > 0) {
          await new Promise(resolve => setTimeout(resolve, wait))
        }

        const job = this.pending.shift()
        if (!job) break

        this.active++
        this.lastStarted = Date.now()

        // Fire and continue filling concurrency slots
        void (async () => {
          try {
            job.resolve(await job.run())
          } catch (error) {
            job.reject(error)
          } finally {
            this.active--
            void this.drain()
          }
        })()
      }
    } finally {
      this.draining = false
    }
  }
}
