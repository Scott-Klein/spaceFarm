// Types shared by the engine and the UI. Kept out of the stores so engine code never imports pinia.
import type { DroneType } from '@/engine/objects/ships/registry';

export interface PlayerState {
  speed: number;
  maxSpeed: number;
  throttle: number;
  pitch: number;
  roll: number;
  yaw: number;
}

// Commands the UI can send. Maneuvers steer the ship every frame until done;
// actions run once and succeed or fail. Each has its own queue in the game store.
export type ManeuverType = 'ALIGN' | 'ORBIT' | 'RECOVER';
export type ActionType = 'LAUNCH' | 'RECOVER' | 'WATCH';

export interface ManeuverCommand {
  target?: string;
  command: ManeuverType;
}

export interface ActionCommand {
  target?: string;
  command: ActionType;
}

export type CameraMode = 'free' | 'follow';
export interface Marker {
  x: number;
  y: number;
  label: string;
  distance: number;
  key: string;
}

/** Snapshot of one of the player's drones, written by the engine every frame. */
export interface DroneState {
  key: string;
  type: DroneType;
  health: number;
  cargo: number;
}
