import type { FlightInput } from '@/engine/systems/FlightSystem';
import type ShipController from '@/engine/controllers/ShipController';
import type { ResolvedCommand } from '@/engine/controllers/ShipController';
import type { ActionCommand } from '@/types/game';

/** This frame's stick input from a maneuver, and whether it's finished. */
export type ManeuverResult = { flight: FlightInput; done: boolean };

/**
 * Runs one frame of a maneuver. Must be synchronous: the frame loop needs the sticks now.
 * Leave a flight field undefined (e.g. thrust) to let the controller's own input fill it.
 */
export type ManeuverHandler = (command: ResolvedCommand, controller: ShipController) => ManeuverResult;

export type ActionResult = { ok: true } | { ok: false; reason: string };

/** Runs an action once. Looks up its own target from command.target; may await. */
export type ActionHandler = (command: ActionCommand, controller: ShipController) => Promise<ActionResult>;

export const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));
