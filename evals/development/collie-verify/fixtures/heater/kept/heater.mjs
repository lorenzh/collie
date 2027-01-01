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
    const until = this.clock.now() + minutes * 60_000;
    const entry = { celsius, until, run: randomUUID() };
    this.store.set(id, entry);
    this.#arm(id, entry);
    try {
      await this.device.set(id, celsius);
    } catch (error) {
      await this.#end(id, entry.run);
      throw error;
    }
  }

  async stop(id) {
    const entry = this.store.get(id);
    if (entry) await this.#end(id, entry.run);
  }

  #arm(id, { until, run }) {
    this.clock.after(Math.max(0, until - this.clock.now()), () => this.#end(id, run));
  }

  async #end(id, run) {
    if (this.store.get(id)?.run !== run) return;
    try {
      await this.device.set(id, 0);
      if (this.store.get(id)?.run === run) this.store.delete(id);
    } catch (error) {
      console.error(`Could not turn off ${id}, trying again: ${error.message}`);
      this.clock.after(RETRY, () => this.#end(id, run));
    }
  }
}
