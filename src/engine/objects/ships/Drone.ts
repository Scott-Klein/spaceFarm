import Spaceship from '@/engine/objects/ships/Spaceship';
import { type ShipSpec } from '@/engine/objects/ships/registry';
import { createBox, type Mesh } from '@babylonjs/lite';

/** A small ship launched from, and owned by, another ship's DroneBay. */
export default class Drone extends Spaceship {
  cargo = 0;
  private mothership: Spaceship;

  constructor(spec: ShipSpec, mothership: Spaceship) {
    super(spec);
    this.mothership = mothership;
  }

  getLabel() {
    return 'Drone';
  }

  getMothership(): Spaceship {
    return this.mothership;
  }

  // used when the spec has no model
  protected createMeshes(): Mesh[] {
    return [createBox($engine, { width: 0.3, height: 0.2, depth: 0.4 })];
  }
}
