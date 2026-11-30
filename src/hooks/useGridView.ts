'use client';
import useLocalStorageState from 'use-local-storage-state';

/**
 * Whether the wall shows its tiles as a plain grid rather than the focus wall
 * (see `focusWallRects`). Off by default: the selected tile is enlarged with
 * the others around it, and the grid is only for those who turn it on in
 * Distribución. Kept for the device, as it is about how this wall reads.
 */
export function useGridView() {
  return useLocalStorageState<boolean>('_tele_grid_view_', {
    defaultValue: false
  });
}
