import RenderableObject from '@/engine/objects/RenderableObject';


export default class SpaceStation extends RenderableObject {

  constructor(modelPath: string) {
    super();
    this.modelPath = modelPath;
  }

    getLabel() {
    return 'SpaceStation'
  }
}
