import GameObject from './GameObject';
import CameraController from '@/engine/systems/CameraController';
import useGameStore from '@/stores/gameState';
import { onBeforeRender, vec3 } from '@babylonjs/lite';
import LightSystem from '@/engine/systems/LightSystem';
import { distance } from '@/utils/extensions';
import Spaceship from '@/engine/objects/ships/Spaceship';
import ShipController from '@/engine/controllers/ShipController';
import { setGameEngine } from '@/utils/globals';
import type { ManeuverType } from '@/types/game';
import Drone from '../objects/ships/Drone';
import type { InputControls } from '../controllers/humanControls/ports/InputControls';
import CompositeHumanControls from '../controllers/humanControls/adapters/CompositeHumanControls';
import UiControls from '../controllers/humanControls/adapters/UiControls';
import KeyboardControls from '../controllers/humanControls/adapters/KeyboardControls';
type GameStore = ReturnType<typeof useGameStore>;

// Type for the store update callback
export type StateUpdateCallback = (state: {
  speed: number;
  throttle: number;
  pitch: number;
  roll: number;
  yaw: number;
}) => void;

export default class GameEngine {
  private readonly TICK_RATE = 120; // 120hz phyics rate no matter our fps
  private readonly DELTA_RATE: number;

  public lightSystem: LightSystem;
  private cameraController: CameraController;
  private inputManager: InputControls;
  private gameObjects: Map<string, GameObject> = new Map<string, GameObject>();
  private player: Spaceship | null = null;
  private selectedObject: GameObject | null = null;
  private gameUi: GameStore = useGameStore();
  private frameTimeAccumulator: number = 0;
  private frameCountAccumulator: number = 0;

  /**
   * Accumulates time from rendering that the physics engine 'pays off'
   * we run through all the ticks that we can until the accumulator is exhausted
   */
  private accumulator: number = 0;
  private stateUpdateCallback: StateUpdateCallback | null = null;

  constructor() {
    this.cameraController = new CameraController();
    const uic = new UiControls(this.gameUi);
    const hc = new KeyboardControls();
    this.inputManager = new CompositeHumanControls([uic, hc]);
    this.lightSystem = new LightSystem();
    this.setupGameLoop();

    this.DELTA_RATE = 1000 / this.TICK_RATE;
    setGameEngine(this);
  }

  private setupGameLoop(): void {
    onBeforeRender($scene, (delta: number) => {
      this.update(delta);
    });
  }

  /**
   * Called on every frame to make sure everything ticks
   * @param deltaTime time since last call (certainly the last frame)
   */
  private update(deltaTime: number): void {
    this.accumulator += deltaTime;
    while (this.accumulator >= this.DELTA_RATE) {
      this.updatePhysics();
      this.accumulator -= this.DELTA_RATE;
    }

    this.updateRender(deltaTime);
    // last: markers need this frame's camera
    this.updateInterface(deltaTime);
  }

  private updatePhysics(): void {
    // Update all game objects
    for (const gameObject of this.gameObjects.values()) {
      gameObject.updatePhysics();
    }
  }

  /**
   * Everything that crosses the engine/UI boundary, once per frame.
   * In: drains the UI's action and maneuver queues into the player's controller.
   * Actions run now; maneuvers are queued and steer from next frame.
   * Out: frame rate, player flight state, player's drones, screen markers.
   */
  private updateInterface(deltaTime: number): void {
    const actions = this.gameUi.drainActions();
    const maneuvers = this.gameUi.drainManeuvers();

    const playerController = this.player?.getController();
    if (playerController instanceof ShipController) {
      // actions find their own target (a docked drone isn't in gameObjects yet)
      for (const a of actions) playerController.runAction(a);

      maneuvers.flatMap((m) => {
        const targetObject = m.target ? this.gameObjects.get(m.target) : undefined;
        if (!targetObject) {
          throw new Error('Fuck this bullshit');
        }

        const whoFor = this.executeFor(m.command, targetObject, playerController);
        if (whoFor) {
          whoFor.pushCommands([{ ...m, targetObject }]);
        }
      });
    }

    this.frameTimeAccumulator += deltaTime;
    this.frameCountAccumulator++;
    if (this.frameTimeAccumulator > 1000) {
      const gputime = $engine.gpuFrameTimeMs;
      this.gameUi.frameRate = `${this.frameCountAccumulator} || gpu ${gputime}`.toString();
      this.frameCountAccumulator = 0;
      this.frameTimeAccumulator = 0;
    }

    // Push state updates to store if callback is registered (Game → UI)
    if (this.stateUpdateCallback && this.player) {
      const angles = this.player.getOrientationAngles();
      this.stateUpdateCallback({
        speed: this.player.getSpeed(),
        throttle: this.player.getThrustPercent(),
        pitch: angles.pitch,
        roll: angles.roll,
        yaw: angles.yaw,
      });
    }

    if (this.player?.droneBay?.getDrones()) {
      this.gameUi.updateDockedDrones(this.player.droneBay.getParkedDrones());
      this.gameUi.updateLaunchedDrones(this.player.droneBay.getLaunchedDrones());
    }

    this.gameUi.markers = [];
    for (const [key, x] of this.gameObjects) {
      if (x.hideFromInterface) continue; // hidden objects shouldnt go on the ui.
      const w2s = this.cameraController.world2Screen(x.position);

      // HERE IS EXACTLY WHERE WE WILL HIDE UNDETECTED OBJECTS FROM THE UI.
      // if(!isPlayerDetected(x) continue) or something like that

      if (x.isPlayer) continue; // lets not show the player for the time being

      const dist = distance(x.position, this.player?.position || vec3(0, 0, 0));
      this.gameUi.markers.push({
        x: w2s.x,
        y: w2s.y,
        label: x.getLabel(),
        distance: dist,
        key: key,
      });
    }
  }

  /**
   * call once per frame, handling dispatching calls to all entities that require action on each frame.
   * NOT for physics work. Physics work is to be done in updatePhysics.
   * Anything called update() without specifying is every frame.
   * Systems that require both kinds of handling will have the special handlers.
   * @param deltaTime time since the last frame in ms
   */
  private updateRender(deltaTime: number): void {
    // Update all game objects
    for (const gameObject of this.gameObjects.values()) {
      gameObject.updateRender(deltaTime);
    }

    // Update camera
    this.cameraController.update();

    this.lightSystem.update();
  }

  async addGameObject(gameObject: GameObject): Promise<string> {
    const k = await gameObject.create();
    this.gameObjects.set(k, gameObject);

    return k;
  }

  async addPlayerObject(gameObject: GameObject): Promise<string> {
    const k = await this.addGameObject(gameObject);
    if (gameObject instanceof Spaceship) {
      this.player = gameObject;
      this.player.isPlayer = true;
      this.cameraController.setTarget(gameObject);
    }
    return k;
  }

  removeGameObject(key: string): boolean {
    const go = this.gameObjects.get(key);
    go?.dispose();
    return this.gameObjects.delete(key);
  }

  getPlayer(): GameObject {
    if (this.player) {
      return this.player;
    } else {
      throw Error('Scene wasnt set up correctly, cant find a player?');
    }
  }

  getSelectedObject(): GameObject | null {
    return this.selectedObject;
  }

  getInputManager(): InputControls {
    return this.inputManager;
  }

  getCameraController(): CameraController {
    return this.cameraController;
  }

  getObject(key: string): GameObject {
    const go = this.gameObjects.get(key);

    if (go) {
      return go;
    }

    throw new Error('fucken hell.')
  }

  /**
   * Register a callback to receive state updates every frame
   * This is how the game engine pushes data to the UI store (Game → UI)
   */
  setStateUpdateCallback(callback: StateUpdateCallback): void {
    this.stateUpdateCallback = callback;
  }

  private executeFor(
    command: ManeuverType,
    target: GameObject,
    player: ShipController,
  ): ShipController | undefined {
    if (command !== 'RECOVER') return player;
    return target instanceof Drone ? target.getController() : undefined;
  }
}
