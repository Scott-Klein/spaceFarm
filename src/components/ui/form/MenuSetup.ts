import type { ContextMenuItem } from '../windows/ContextMenu/ContextMenu';

export interface Menu {
  label: string;
  items?: ContextMenuItem[];
}
