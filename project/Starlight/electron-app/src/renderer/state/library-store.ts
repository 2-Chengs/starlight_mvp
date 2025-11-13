import { create } from 'zustand';

export interface LibraryTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationMs: number;
}

interface LibraryState {
  trackIds: string[];
  tracksById: Record<string, LibraryTrack>;
  isLoading: boolean;
  lastSyncedAt?: number;
  setLibrary: (tracks: LibraryTrack[]) => void;
  setLoading: (value: boolean) => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  trackIds: [],
  tracksById: {},
  isLoading: false,
  lastSyncedAt: undefined,
  setLibrary: (tracks) =>
    set(() => {
      const tracksById: Record<string, LibraryTrack> = {};
      const trackIds: string[] = [];

      for (const track of tracks) {
        tracksById[track.id] = track;
        trackIds.push(track.id);
      }

      return {
        tracksById,
        trackIds,
        isLoading: false,
        lastSyncedAt: Date.now(),
      };
    }),
  setLoading: (value) => set({ isLoading: value }),
}));

export const useTrackIds = () => useLibraryStore((state) => state.trackIds);
export const useTracksById = () => useLibraryStore((state) => state.tracksById);
export function selectTrackById(id: string) {
  return useLibraryStore.getState().tracksById[id];
}

export function selectAllTracks(): LibraryTrack[] {
  const { trackIds, tracksById } = useLibraryStore.getState();
  return trackIds.map((id) => tracksById[id]).filter(Boolean);
}

export function selectTrackCount() {
  return useLibraryStore.getState().trackIds.length;
}
