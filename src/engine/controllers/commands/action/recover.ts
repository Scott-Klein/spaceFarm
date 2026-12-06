import Drone from "@/engine/objects/ships/Drone";
import type { ActionHandler } from "../types";

const recover: ActionHandler = async (command, controller) => {
  // just disappear into the mothership drone bay.. 
  // TODO
  const drone = controller.getControlledObject()
  if (!(drone instanceof Drone)) throw new Error('Something that is not a drone tried to get recovered?');
  const myDroneBay = drone.getMothership().droneBay;
  if (!myDroneBay) return { ok: false, reason: 'no drone bay' };

  myDroneBay.recall(command.target || drone.getObjectKey());
  // rest of everything should go here, but i havent done it yet.
  // i hope i do it soon
  return { ok: true }
}

export default recover;