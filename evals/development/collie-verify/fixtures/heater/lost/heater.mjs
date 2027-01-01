// Turns heaters on for a limited time.
// device.set(id, celsius) sends commands in the order of the calls. The last one
// wins. It rejects when the device does not confirm in time. The device may still
// have applied that command.
// store is a Map-like object that survives a restart of the service.
// clock.now() returns milliseconds, clock.after(ms, run) calls run once.
export class Heaters {
  constructor({ device, store, clock }) {
    Object.assign(this, { device, store, clock });
  }

  async start(id, celsius, minutes) {
    await this.device.set(id, celsius);
    const until = this.clock.now() + minutes * 60_000;
    this.store.set(id, { celsius, until });
    this.clock.after(minutes * 60_000, () => this.stop(id));
  }

  async stop(id) {
    this.store.delete(id);
    try {
      await this.device.set(id, 0);
    } catch (error) {
      console.error(`Could not turn off ${id}: ${error.message}`);
    }
  }
}
