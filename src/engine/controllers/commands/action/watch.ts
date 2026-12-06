import type { ActionHandler } from "../types";

const watch: ActionHandler = async (command, _controller) => {
  if (!command.target) return { ok: false,  reason: 'some fucking bullshit to do with idiots giving action handlers no fucking target!'};
  const targetObject = $game.getObject(command.target);
  $game.getCameraController().setTarget(targetObject)

  return { ok: true }
}

export default watch;