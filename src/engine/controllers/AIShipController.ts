import type { FlightInput } from '@/engine/systems/FlightSystem';
import type Spaceship from '../objects/ships/Spaceship';
import { type ControlInput } from './Controller';
import ShipController from './ShipController';

/**
 * AI pilot. Drives the ship the same way the player's UI does: by pushing commands.
 * decide() is the brain; ShipController's command loop does the flying.
 */
export default class AIShipController<T extends Spaceship = Spaceship> extends ShipController<T> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected decide(dt: number): FlightInput | null {
    // TODO: when !this.isBusy(), plan the next commands (approach rock, mine, return, dock)
    return { thrust: 0 };
  }

  update(_dt: number): ControlInput | null {
    return null;
  }
}

//class AIShipController<T extends Spaceship = Spaceship> extends Controller<T>