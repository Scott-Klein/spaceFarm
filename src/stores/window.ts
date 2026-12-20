import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { windowTypes, Window } from '@/types/windows';
import type { ContextMenu, EntityKind, MenuContext } from '@/components/ui/windows/ContextMenu/ContextMenu';
import { defaultWindows } from '@/types/windows';

const useWindowStore = defineStore('windowStore', () => {
  const windows = ref<Record<string, Window>>({});
  const contextMenu = ref<ContextMenu | null>(null);
  const openWindows = computed((): Window[] => {
    return Object.values(windows.value).filter((t) => t.open);
  });
  const minimisedWindows = computed((): Window[] => {
    return openWindows.value.filter((t) => t.minimised);
  });

  const close = (win: string) => {
    windows.value[win].open = false;
  };

  const open = (win: string) => {
    windows.value[win].open = true;
    windows.value[win].minimised = false;
  };

  const minimise = (win: string) => {
    windows.value[win].minimised = true;
  };

  /** Opens the menu for one entity at the cursor. `context` is where the click happened. */
  const openContext = (
    ev: MouseEvent,
    kind: EntityKind,
    key: string,
    context: MenuContext = 'world',
  ) => {
    contextMenu.value = { target: { kind, key, context }, x: ev.clientX, y: ev.clientY };
  };

  const closeContext = () => {
    contextMenu.value = null;
  };

  const createWindow = (win: windowTypes) => {
    // copy! if we don't copy then you get a nasty bug.
    const newWindow: Window = { ...defaultWindows[win], id: crypto.randomUUID() };
    windows.value[newWindow.id] = newWindow;
  };

  return {
    close,
    open,
    minimise,
    createWindow,
    openContext,
    closeContext,
    openWindows,
    minimisedWindows,
    windows,
    contextMenu,
  };
});

export default useWindowStore;
