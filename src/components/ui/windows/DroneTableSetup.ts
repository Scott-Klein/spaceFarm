import type { DroneState } from '@/types/game';
import type { TableColumn } from '../form/TableSetup';

/** Engine keys look like `Drone:<uuid>`; show the first few uuid characters. */
export const shortId = (key: string) => key.slice(key.indexOf(':') + 1).slice(0, 6);

// One entry per column. To add one: put the field on DroneState, fill it in
// droneMapToDroneState (stores/gameState.ts), then add a line here.
export const droneColumns: TableColumn<DroneState>[] = [
  { header: 'track', cell: (d) => shortId(d.key) },
  { header: 'state', cell: (d) => d.status, sort: (a, b) => a.status.localeCompare(b.status) },
  { header: 'cargo', cell: (d) => d.cargo, sort: (a, b) => a.cargo - b.cargo },
];
