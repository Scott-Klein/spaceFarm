import Drone from '@/engine/objects/ships/Drone';
import type Spaceship from '@/engine/objects/ships/Spaceship';
import { DRONE_SPECS } from '@/engine/objects/ships/registry';
import AIShipController from '../controllers/AIShipController';

/** Hangar for a ship's drones: owns the list, launches and recalls them. */
export default class DroneBay {
  // keyed by the engine's object key, so the UI can point at one
  private parked = new Map<string, Drone>();
  private launched = new Map<string, Drone>();

  private owner: Spaceship;
  private capacity: number;

  constructor(owner: Spaceship, capacity: number) {
    this.owner = owner;
    this.capacity = capacity;

    for (let i = 0; i < capacity; i++) {
      const d = new Drone(DRONE_SPECS.mining, this.owner);
      this.parked.set(d.getObjectKey(), d);
    }
  }

  /** Spawn a drone at the owner and hand it to an AI. Null if that drone isn't docked. */
  async launch(id: string): Promise<Drone | null> {
    const d = this.parked.get(id);
    if (d === undefined) return null;

    // move it out of the bay before the await: a second launch of the same id while this
    // one loads then finds nothing, instead of spawning the drone twice
    this.parked.delete(id);
    this.launched.set(id, d);

    // TODO: launch from a bay node on the owner's model rather than its centre
    d.position = { ...this.owner.position };
    d.orientation = { ...this.owner.orientation };
    const flight = d.getFlightSystem();

    // reset the flight system clean for this launch
    flight.reset();
    flight.setOrientation(this.owner.orientation);
    flight.setVelocity(this.owner.getVelocity());
    d.possess(new AIShipController());

    try {
      await $game.addGameObject(d);
    } catch (e) {
      // spawn failed: put it back so it can be launched again
      this.launched.delete(id);
      this.parked.set(id, d);
      throw e;
    }
    return d;
  }

  /** TODO: fly back and dock. Needs a GameEngine.removeGameObject to despawn on arrival. */
  async recall(id: string): Promise<Drone | null> {
    const d = this.launched.get(id);
    if (d === undefined) return null;

    this.parked.set(id, d);
    this.launched.delete(id);

    await $game.removeGameObject(id);

    // have to find out if the camera is attached to the drone

    const cam = $game.getCameraController();
    if (cam.getTarget()?.getObjectKey() === d.getObjectKey()) {
      // the camera has this drone, we should just attach back to the player ship
      // otherwise the camera will be stuck until retargeted.
      cam.setTarget($game.getPlayer());
    }
    return d;
  }

  /** Every drone this ship owns, docked, launched. */
  getDrones(): ReadonlyMap<string, Drone> {
    const m = new Map([...this.parked, ...this.launched]);
    return m;
  }

  getParkedDrones(): ReadonlyMap<string, Drone> {
    return this.parked;
  }

  getLaunchedDrones(): ReadonlyMap<string, Drone> {
    return this.launched;
  }

  getCapacity(): number {
    return this.capacity;
  }
}
