import type { ActionType, ManeuverType } from '@/types/game';
import type { ActionHandler, ManeuverHandler } from './types';
import align from './align';
import launch from './action/launch';
import recover from './manuever/recover';

// Records over each union: adding a command is a type error until it has a handler here
export const MANEUVER_HANDLERS: Record<ManeuverType, ManeuverHandler> = {
  ALIGN: align,
  ORBIT: align, // TODO: real orbit handler
  RECOVER: recover,
};

export const ACTION_HANDLERS: Record<ActionType, ActionHandler> = {
  LAUNCH: launch,
  RECOVER: async () => ({ ok: false, reason: 'not implemented' }), // TODO: needs DroneBay.recall
};

export type { ActionHandler, ActionResult, ManeuverHandler, ManeuverResult } from './types';
