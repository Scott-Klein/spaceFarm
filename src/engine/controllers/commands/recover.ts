import type { ActionHandler } from "./types";

const recover: ActionHandler = async (command, controller) => {
  const bay = controller.getControlledObject()?.droneBay;
  if (!bay) return { ok: false, reason: 'No drone bay exists for the drone' };

  if (!command.target) return { ok: false, reason: 'no drone target' };

  bay.recall(command.target);
}