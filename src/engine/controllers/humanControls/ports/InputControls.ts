export type KeyCommand =
  | 'forward'
  | 'backward'
  | 'left'
  | 'right'
  | 'up'
  | 'down'
  | 'rollLeft'
  | 'rollRight'
  | 'pitchUp'
  | 'pitchDown'
  | 'yawLeft'
  | 'yawRight'
  | 'toggleCamera';

export interface InputControls {
  isCommandActive(command: KeyCommand): boolean;
}
