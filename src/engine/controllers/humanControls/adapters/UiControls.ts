import type { KeyCommand, InputControls } from '../ports/InputControls';
import useGameStore from '@/stores/gameState';

class UiControls implements InputControls {
  private gameUi: ReturnType<typeof useGameStore>;

  constructor(gameUiStore: ReturnType<typeof useGameStore> ) {
    this.gameUi = gameUiStore;
  }

  isCommandActive(_command: KeyCommand): boolean {
    // TODO: wire up something with the store
    return false;
  }
}

export default UiControls;
