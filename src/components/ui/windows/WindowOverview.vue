<template>
  <div><DataTable :columns="overviewColumns" :rows="game.markers" /></div>
</template>

<script setup lang="ts">
import useGameStore from '@/stores/gameState';
import DataTable from '../form/DataTable.vue';
import { overviewColumns } from './OverviewTableSetup';
const game = useGameStore();
</script>
