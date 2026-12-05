import type { ActionHandler } from '../types';

/** Launch a docked drone. command.target is its key in the ship's drone bay. */
const launch: ActionHandler = async (command, controller) => {
  const bay = controller.getControlledObject()?.droneBay;
  if (!bay) return { ok: false, reason: 'no drone bay' };
  if (!command.target) return { ok: false, reason: 'no drone selected' };
  const drone = await bay.launch(command.target);
  return drone ? { ok: true } : { ok: false, reason: 'drone not in bay' };
};

export default launch;
