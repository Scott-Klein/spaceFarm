import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

// Throwaway stand-in for the formation system
export type Shape = 'Wedge' | 'Line' | 'Column';
export type ShipState = 'FREE' | 'FORMING' | 'HOLDING' | 'AWAY';

type Point = { x: number; y: number };

interface MockShip extends Point {
  key: string;
  vx: number;
  vy: number;
  angle: number;
  settled: boolean;
  jobLeft: number;
}

const side = (slot: number) => (slot % 2 ? 1 : -1);
const row = (slot: number) => Math.floor(slot / 2) + 1;

const SHAPES: Record<Shape, (slot: number) => Point> = {
  Wedge: (s) => ({ x: side(s) * row(s), y: row(s) }),
  Line: (s) => ({ x: side(s) * row(s), y: 0 }),
  Column: (s) => ({ x: 0, y: s + 1 }),
};
export const SHAPE_NAMES = Object.keys(SHAPES) as Shape[];

export const JOB_SECONDS = 5;
const PLOT_RADIUS = 80;
const MAX_GAP = 36;
const LEADER_TURN_RATE = 90;
const PULL = 6;
const DAMPING = 2;

const rotate = (p: Point, degrees: number): Point => {
  const a = (degrees * Math.PI) / 180;
  return { x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) };
};

export const useFormationMock = (launchedKeys: () => string[]) => {
  const ships = ref<MockShip[]>([]);
  const members = ref<string[]>([]);
  const shape = ref<Shape>('Wedge');
  const spacing = ref(60);
  const joinOnLaunch = ref(true);
  const heading = ref(0);
  const headingOrder = ref(0);

  const find = (key: string) => ships.value.find((s) => s.key === key);

  const stateOf = (ship: MockShip): ShipState => {
    if (!members.value.includes(ship.key)) return 'FREE';
    if (ship.jobLeft > 0) return 'AWAY';
    return ship.settled ? 'HOLDING' : 'FORMING';
  };

  const slots = computed(() => {
    const offsets = members.value.map((_, i) => SHAPES[shape.value](i));
    const reach = Math.max(1, ...offsets.map((o) => Math.hypot(o.x, o.y)));
    const gap = Math.min(MAX_GAP, PLOT_RADIUS / reach) * (0.5 + spacing.value / 200);
    return offsets.map((o) => rotate({ x: o.x * gap, y: o.y * gap }, heading.value));
  });

  const rows = computed(() =>
    ships.value.map((s) => {
      const slot = members.value.indexOf(s.key);
      return { key: s.key, slot: slot < 0 ? null : slot + 1, state: stateOf(s) };
    }),
  );

  const formUp = (key: string) => {
    if (!members.value.includes(key)) members.value.push(key);
  };
  const breakOff = (key: string) => {
    members.value = members.value.filter((k) => k !== key);
    const ship = find(key);
    if (ship) Object.assign(ship, { settled: false, jobLeft: 0 });
  };
  const formUpAll = () => ships.value.forEach((s) => formUp(s.key));
  const breakAll = () => [...members.value].forEach(breakOff);

  const moveToSlot = (key: string, slot: number) => {
    const from = members.value.indexOf(key);
    const other = members.value[slot];
    if (from < 0 || other === undefined) return;
    members.value[slot] = key;
    members.value[from] = other;
  };

  const giveJob = (key: string, seconds = JOB_SECONDS) => {
    const ship = find(key);
    if (ship) Object.assign(ship, { settled: false, jobLeft: seconds });
  };

  const turnLeader = (degrees: number) => {
    headingOrder.value += degrees;
  };

  // new array every frame
  watch(
    () => launchedKeys().join(),
    () => {
      const keys = launchedKeys();
      for (const s of ships.value) if (!keys.includes(s.key)) breakOff(s.key);
      ships.value = ships.value.filter((s) => keys.includes(s.key));

      for (const key of keys) {
        if (find(key)) continue;
        const kick = rotate({ x: 0, y: 60 }, ships.value.length * 137);
        ships.value.push({
          key, x: 0, y: 0, vx: kick.x, vy: kick.y, angle: heading.value, settled: false, jobLeft: 0,
        });
        if (joinOnLaunch.value) formUp(key);
      }
    },
    { immediate: true },
  );

  const stepShip = (ship: MockShip, dt: number) => {
    const slot = members.value.indexOf(ship.key);
    ship.jobLeft = Math.max(0, ship.jobLeft - dt);

    let target: Point = ship;
    if (slot >= 0) target = ship.jobLeft > 0 ? { x: side(slot) * 80, y: -80 } : slots.value[slot];

    const dx = target.x - ship.x;
    const dy = target.y - ship.y;
    ship.vx += (dx * PULL - ship.vx * DAMPING) * dt;
    ship.vy += (dy * PULL - ship.vy * DAMPING) * dt;
    ship.x += ship.vx * dt;
    ship.y += ship.vy * dt;

    const gap = Math.hypot(dx, dy);
    if (gap > 5) ship.settled = false;
    else if (gap < 1.5 && Math.hypot(ship.vx, ship.vy) < 4) ship.settled = true;

    if (slot < 0) return;
    const want = gap > 5 ? (Math.atan2(dx, -dy) * 180) / Math.PI : heading.value;
    const diff = ((((want - ship.angle) % 360) + 540) % 360) - 180;
    ship.angle += diff * Math.min(1, 6 * dt);
  };

  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const turn = headingOrder.value - heading.value;
    heading.value += Math.sign(turn) * Math.min(Math.abs(turn), LEADER_TURN_RATE * dt);
    for (const s of ships.value) stepShip(s, dt);
    frame = requestAnimationFrame(tick);
  };
  onMounted(() => {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
  onUnmounted(() => cancelAnimationFrame(frame));

  return {
    ships, members, slots, rows, shape, spacing, joinOnLaunch, heading, stateOf,
    formUp, breakOff, formUpAll, breakAll, moveToSlot, giveJob, turnLeader,
  };
};
