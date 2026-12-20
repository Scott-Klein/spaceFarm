import type { KeyCommand, InputControls } from '../ports/InputControls';

class CompositeHumanControls implements InputControls {
  private inputs: InputControls[];

  constructor(inputs: InputControls[]) {
    this.inputs = inputs;
  }

  isCommandActive(command: KeyCommand): boolean {
    return this.inputs.some((input) => input.isCommandActive(command));
  }
}

export default CompositeHumanControls;
