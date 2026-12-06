import type { FlightInput } from '@/engine/systems/FlightSystem';
import type Spaceship from '../objects/ships/Spaceship';
import ShipController, { type ResolvedCommand } from './ShipController';
import type { ActionCommand } from '@/types/game';
import Drone from '../objects/ships/Drone';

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

  protected onCommandDone(command: ResolvedCommand): void {
    if (command.command === 'RECOVER') {
      // lets run the action for recover now we're close enough to be recovered
      // generate an action
      const d = this.getControlledObject();
      if (d instanceof Drone) {
        const recover: ActionCommand = {
          command: 'RECOVER',
          target: d.getObjectKey(),
        };
        this.runAction(recover);
      }
    }
  }
}

//class AIShipController<T extends Spaceship = Spaceship> extends Controller<T>
