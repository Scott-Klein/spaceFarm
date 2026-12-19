import useGameStore from '@/stores/gameState';

export type MenuContext = 'world' | 'droneTable' | 'overview';
interface Gate {
  in?: MenuContext[];
  when?: (t: MenuTarget) => boolean;
}
/** Filters items by their gates, then drops empty submenus and leading, trailing or doubled dividers. */
export const resolveMenu = (items: ContextMenuItem[], t: MenuTarget): ContextMenuItem[] => {
  const out: ContextMenuItem[] = [];
  for (const item of items) {
    if (!isVisible(item, t)) continue;
    if (item.type === 'DIVIDER') {
      if (out.length && out[out.length - 1].type !== 'DIVIDER') out.push(item);
    } else if (item.type === 'SUBMENU') {
      const children = resolveMenu(item.children, t);
      if (children.length) out.push({ ...item, children });
    } else {
      out.push(item);
    }
  }
  if (out[out.length - 1]?.type === 'DIVIDER') out.pop();
  return out;
};

export type EntityKind = 'DRONE' | 'ASTEROID' | 'SPACESTATION' | 'PLANET' | 'UNKNOWN';

export interface MenuTarget {
  kind: EntityKind;
  key: string;
  context: MenuContext;
}

/** Marker labels come from the engine's getLabel(); only these kinds have a menu. */
const KIND_BY_LABEL: Partial<Record<string, EntityKind>> = {
  Drone: 'DRONE',
  Asteroid: 'ASTEROID',
};
export const kindFromLabel = (label: string): EntityKind | undefined => KIND_BY_LABEL[label];
export const kindFromKey = (key: string): EntityKind => {
  if (key.toLowerCase().includes('drone'.toLowerCase())) return 'DRONE';
  if (key.toLowerCase().includes('planet'.toLowerCase())) return 'PLANET';
  if (key.toLowerCase().includes('spaceStation'.toLowerCase())) return 'SPACESTATION';
  if (key.toLowerCase().includes('asteroid'.toLowerCase())) return 'ASTEROID';
  return 'UNKNOWN';
};
const isVisible = (item: ContextMenuItem, t: MenuTarget) =>
  (!item.in || item.in.includes(t.context)) && (!item.when || item.when(t));

export type ContextMenuItem =
  | ({ type: 'BUTTON'; label: string; onClick: (key: string) => void } & Gate)
  | ({ type: 'SUBMENU'; label: string; children: ContextMenuItem[] } & Gate)
  | ({ type: 'DIVIDER' } & Gate);

/** The open menu: what was clicked and where. Items are resolved from MENUS at render time. */
export interface ContextMenu {
  target: MenuTarget;
  x: number;
  y: number;
}

export const MENUS: Record<EntityKind, ContextMenuItem[]> = {
  DRONE: [
    { type: 'BUTTON', label: 'Launch', onClick: (t) => useGameStore().pushAction(t, 'LAUNCH') },
    { type: 'BUTTON', label: 'Recover', onClick: (t) => useGameStore().pushManeuver(t, 'RECOVER') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
  ASTEROID: [
    { type: 'BUTTON', label: 'Align to', onClick: (t) => useGameStore().pushManeuver(t, 'ALIGN') },
    { type: 'BUTTON', label: 'Orbit', onClick: (t) => useGameStore().pushManeuver(t, 'ORBIT') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
  PLANET: [
    { type: 'BUTTON', label: 'Align to', onClick: (t) => useGameStore().pushManeuver(t, 'ALIGN') },
    { type: 'BUTTON', label: 'Orbit', onClick: (t) => useGameStore().pushManeuver(t, 'ORBIT') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
  UNKNOWN: [],
  SPACESTATION: [
    { type: 'BUTTON', label: 'Align to', onClick: (t) => useGameStore().pushManeuver(t, 'ALIGN') },
    { type: 'BUTTON', label: 'Orbit', onClick: (t) => useGameStore().pushManeuver(t, 'ORBIT') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
};
