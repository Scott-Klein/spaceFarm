import Drone from '@/engine/objects/ships/Drone';
import type Spaceship from '@/engine/objects/ships/Spaceship';
import AIShipController from '../controllers/AIShipController';
import ShipController, { type ResolvedCommand } from '../controllers/ShipController';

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
      // lets make a drone
      const id = crypto.randomUUID();
      const d = new Drone('mining', this.owner, id);
      this.parked.set(id, d);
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
    d.possess(new AIShipController());

    try {
      await $game.addGameObject(d, id);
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
    const d = this.parked.get(id);
    if (d === undefined) return null;

    const dc = d.getController();
    if (dc instanceof ShipController) {
      const sc = dc as ShipController<Drone>;
      const align: ResolvedCommand = {
        command: 'ALIGN',
        targetObject: d.getMothership()
      }
      sc.pushCommands([align])
      // push an align command and make sure thrust is positvie so we fly back to the ship.
      // also i guess queue up a recover action so that the drone deletes/moves itself into the launch bay again when
      // close enough
      // im gonig to bed good luck future self.
      //dc.pushCommands()
    }

    // rest of it all, dont know what goes here yet
    return d;
  }

  /** Every drone this ship owns, docked, launched. */
  getDrones(): ReadonlyMap<string, Drone> {
    const m = new Map([...this.parked, ...this.launched])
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
