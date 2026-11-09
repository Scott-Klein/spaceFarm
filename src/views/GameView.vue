<template>
  <div class="relative flex flex-1 min-h-0 w-full select-none text-white overflow-hidden">
    <canvas
      ref="canvasRef"
      touch-action="none"
      class="h-full flex-5 min-h-0 min-w-0 outline-none absolute inset-0 w-full h-full outline-none"
    ></canvas>
    <OverlayUI />
    <OverviewWindow />
    <FpsCounter />
    <ShipStatus />
    <ShipUi />
    <CameraToggle />
    <SpeedoMeter />
    <DroneWindow />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import setupBabylonScene from '@/composables/useBabylonScene';
import { GameEngine, SceneBuilder } from '@/engine';
import useGameStore from '@/stores/gameState';
import DroneWindow from '@/components/ui/DroneWindow.vue';
import ShipUi from '@/components/ui/ship/ShipUi.vue';
import FpsCounter from '@/components/ui/FpsCounter.vue';
import CameraToggle from '@/components/ui/CameraToggle.vue';
import ShipStatus from '@/components/ui/ship/ShipStatus.vue';
import OverlayUI from '@/components/ui/OverlayUI.vue';
import OverviewWindow from '@/components/ui/OverviewWindow.vue';
import SpeedoMeter from '@/components/ui/SpeedoMeter.vue';
const canvasRef = ref<HTMLCanvasElement | null>(null);
const gameStore = useGameStore();
let babylonSetupResult: Awaited<ReturnType<typeof setupBabylonScene>>;
let gameEngine: GameEngine;
let unmounted = false;
onMounted(async () => {
  if (!canvasRef.value) {
    return;
  }
  try {
  babylonSetupResult = await setupBabylonScene({
    canvas: canvasRef.value,
    onSceneReady: async () => {
      gameEngine = new GameEngine();

      gameEngine.setStateUpdateCallback((state) => {
        gameStore.updatePlayerState(state);
      });

      const inputManager = gameEngine.getInputManager();
      inputManager.onCommand('toggleCamera', () => {
        if (inputManager.wasCommandJustPressed('toggleCamera')) {
          gameStore.toggleCameraMode();
        }
      });

      const sceneBuilder = new SceneBuilder(gameEngine);
      await sceneBuilder.buildScene();
    },
  });
  // unmounted (or hot-reloaded) while we were still setting up: tear this engine down
  if (unmounted) babylonSetupResult.dispose();
  } catch (e) {
    console.error('[dbg] setup FAILED', e);
  }
});

onUnmounted(() => {
  unmounted = true;
  if (babylonSetupResult) {
    babylonSetupResult.dispose();
  }
});
</script>
