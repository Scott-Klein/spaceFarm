import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type {
  ActionCommand,
  ActionType,
  CameraMode,
  DroneState,
  DroneStatus,
  ManeuverCommand,
  ManeuverType,
  Marker,
  PlayerState,
} from '@/types/game';
import type Drone from '@/engine/objects/ships/Drone';

/**
 * Game state store - Bridge between game engine and UI
 * The game engine writes to this store, UI components read from it
 * UI components can send commands back through action methods
 */
const useGameStore = defineStore('game', () => {
  // Player ship state
  const player = ref<PlayerState>({
    speed: 0,
    maxSpeed: 1,
    throttle: 0,
    pitch: 0,
    roll: 0,
    yaw: 0,
  });

  const maneuverQueue = ref<ManeuverCommand[]>([]);
  const actionQueue = ref<ActionCommand[]>([]);
  const dockedDrones = ref<DroneState[]>([]);
  const launchedDrones = ref<DroneState[]>([]);

  const markers = ref<Marker[]>([]);

  const frameRate = ref<string>();

  // Camera state
  const cameraMode = ref<CameraMode>('free');

  // Update methods called by game engine
  const updatePlayerSpeed = (speed: number) => {
    player.value.speed = speed;
  }

  const updatePlayerMaxSpeed = (maxSpeed: number) => {
    player.value.maxSpeed = maxSpeed;
  }

  const updatePlayerThrottle = (throttle: number) => {
    player.value.throttle = throttle;
  }

  const droneMapToDroneState = (
    whateverMap: ReadonlyMap<string, Drone>,
    status: DroneStatus,
  ): DroneState[] => {
    const v: DroneState[] = [];

    for (const [key, drone] of whateverMap) {
      v.push({
        key: key,
        cargo: drone.cargo,
        status,
      })
    }
    return v;
  }

  const updateDockedDrones = (d: ReadonlyMap<string, Drone>) => {
    dockedDrones.value = droneMapToDroneState(d, 'DOCKED');
  }

  const updateLaunchedDrones = (d: ReadonlyMap<string, Drone>) => {
    launchedDrones.value = droneMapToDroneState(d, 'LAUNCHED');
  }

  /** Every drone, launched first, each tagged with its status. */
  const drones = computed((): DroneState[] => [...launchedDrones.value, ...dockedDrones.value]);

  const pushManeuver = (key: string, command: ManeuverType) => {
    maneuverQueue.value.push({ target: key, command });
  }

  const pushAction = (key: string, command: ActionType) => {
    actionQueue.value.push({ target: key, command });
  }

  const drainManeuvers = (): ManeuverCommand[] => {
    const maneuvers = maneuverQueue.value;
    maneuverQueue.value = [];
    return maneuvers;
  }

  const drainActions = (): ActionCommand[] => {
    const actions = actionQueue.value;
    actionQueue.value = [];
    return actions;
  }

  const updatePlayerOrientation = (pitch: number, roll: number, yaw: number) => {
    player.value.pitch = pitch;
    player.value.roll = roll;
    player.value.yaw = yaw;
  }

  // Batch update for efficiency - call this once per framezzzzzzzzz
  const updatePlayerState = (state: Partial<PlayerState>) => {
    if (state.speed !== undefined) player.value.speed = state.speed;
    if (state.maxSpeed !== undefined) player.value.maxSpeed = state.maxSpeed;
    if (state.throttle !== undefined) player.value.throttle = state.throttle;
    if (state.pitch !== undefined) player.value.pitch = state.pitch;
    if (state.roll !== undefined) player.value.roll = state.roll;
    if (state.yaw !== undefined) player.value.yaw = state.yaw;
  }

  // Camera control actions (called by UI)
  const setCameraMode = (mode: CameraMode) => {
    cameraMode.value = mode;
  }

  const toggleCameraMode = () => {
    cameraMode.value = cameraMode.value === 'free' ? 'follow' : 'free';
  }

  return {
    player,
    cameraMode,
    frameRate,
    markers,
    launchedDrones,
    dockedDrones,
    drones,
    updateDockedDrones,
    updateLaunchedDrones,
    updatePlayerSpeed,
    updatePlayerMaxSpeed,
    updatePlayerThrottle,
    updatePlayerOrientation,
    updatePlayerState,
    setCameraMode,
    toggleCameraMode,
    pushManeuver,
    pushAction,
    drainManeuvers,
    drainActions,
  };
});

export default useGameStore;
