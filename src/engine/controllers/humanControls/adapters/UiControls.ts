import type { KeyCommand, InputControls } from '../ports/InputControls';
import useGameStore from '@/stores/gameState';

class UiControls implements InputControls {
  private gameUi: ReturnType<typeof useGameStore>;

  constructor(gameUiStore: ReturnType<typeof useGameStore>) {
    this.gameUi = gameUiStore;
  }

  isCommandActive(_command: KeyCommand): boolean {
    // TODO: wire up something with the store
    switch (_command) {
      case 'forward':
        return (this.gameUi.player.throttle < this.gameUi.throttleDemand);
      case 'backward':
        return (this.gameUi.player.throttle > this.gameUi.throttleDemand);
      default:
        return false;
    }
  }
}

export default UiControls;
