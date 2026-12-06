import { type ManeuverHandler } from '../types';
import Drone from '@/engine/objects/ships/Drone';
import align from '../align';
import { distance } from '@/utils/extensions';

const RECOVER_RANGE = 10;
const THRUST_CONE = 15 * (Math.PI / 180);

/** Turn the nose onto the target. Leaves thrust and roll to the controller. */
const recover: ManeuverHandler = (command, controller) => {
  const drone = controller.getControlledObject();
  if (!(drone instanceof Drone)) throw new Error('Only a drone can recover!');
  const target = drone.getMothership();
  const { flight } = align({ ...command, targetObject: target }, controller);
  
  const thrust = controller.angleTo(target.position) < THRUST_CONE ? 1 : 0;

  const arrived = distance(drone.position, target.position) < RECOVER_RANGE;
  if (arrived) controller.runAction({ command: 'RECOVER' });

  return { flight: { ...flight, thrust }, done: arrived };
};

export default recover;
