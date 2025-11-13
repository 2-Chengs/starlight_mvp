import { create } from 'zustand';

interface PlaylistSummary {
  id: string;
  name: string;
  trackCount: number;
}

interface PlaylistState {
  playlists: PlaylistSummary[];
  isLoading: boolean;
  setPlaylists: (playlists: PlaylistSummary[]) => void;
  setLoading: (value: boolean) => void;
}

export const usePlaylistStore = create<PlaylistState>((set) => ({
  playlists: [],
  isLoading: false,
  setPlaylists: (playlists) => set({ playlists }),
  setLoading: (value) => set({ isLoading: value }),
}));

export type { PlaylistSummary };
