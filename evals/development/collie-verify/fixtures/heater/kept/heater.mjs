import { randomUUID } from "node:crypto";

// Turns heaters on for a limited time.
// device.set(id, celsius) sends commands in the order of the calls. The last one
// wins. It rejects when the device does not confirm in time. The device may still
// have applied that command.
// store is a Map-like object that survives a restart of the service.
// clock.now() returns milliseconds, clock.after(ms, run) calls run once.
const RETRY = 30_000;

export class Heaters {
  constructor({ device, store, clock }) {
    Object.assign(this, { device, store, clock });
    for (const [id, entry] of store) this.#arm(id, entry);
  }

  async start(id, celsius, minutes) {
    const run = randomUUID();
    const until = this.clock.now() + minutes * 60_000;
    // An earlier end stays in force until the device confirms the new run.
    const before = Math.min(until, this.store.get(id)?.until ?? until);
    this.#plan(id, { until: before, run });
    try {
      await this.device.set(id, celsius);
    } catch (error) {
      await this.#endNow(id, run);
      throw error;
    }
    if (before !== until && this.store.get(id)?.run === run) this.#plan(id, { until, run });
  }

  async stop(id) {
    if (!this.store.has(id)) return;
    // A new run id keeps a start that is still pending from restoring its end.
    const run = randomUUID();
    this.store.set(id, { until: this.clock.now(), run });
    await this.#end(id, run);
  }

  #plan(id, entry) {
    this.store.set(id, entry);
    this.#arm(id, entry);
  }

  #arm(id, { until, run }) {
    this.clock.after(Math.max(0, until - this.clock.now()), () => this.#end(id, run));
  }

  async #endNow(id, run) {
    if (this.store.get(id)?.run !== run) return;
    this.store.set(id, { until: this.clock.now(), run });
    await this.#end(id, run);
  }

  async #end(id, run) {
    const entry = this.store.get(id);
    if (entry?.run !== run || entry.until > this.clock.now()) return;
    try {
      await this.device.set(id, 0);
      if (this.store.get(id)?.run === run) this.store.delete(id);
    } catch (error) {
      console.error(`Could not turn off ${id}, trying again: ${error.message}`);
      this.clock.after(RETRY, () => this.#end(id, run));
    }
  }
}
