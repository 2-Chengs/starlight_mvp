import { create } from 'zustand';

import type { LibraryTrack } from './library-store';

interface PlaybackState {
  queue: string[];
  activeTrackId?: string;
  isPlaying: boolean;
  positionMs: number;
  volume: number;
  isMuted: boolean;
  setActiveTrack: (trackId: string | undefined) => void;
  setQueue: (queue: string[]) => void;
  setPlaybackStatus: (status: Partial<Pick<PlaybackState, 'isPlaying' | 'positionMs'>>) => void;
  setVolume: (volume: number, isMuted?: boolean) => void;
}

export const usePlaybackStore = create<PlaybackState>((set) => ({
  queue: [],
  activeTrackId: undefined,
  isPlaying: false,
  positionMs: 0,
  volume: 1,
  isMuted: false,
  setActiveTrack: (trackId) => set({ activeTrackId: trackId }),
  setQueue: (queue) => set({ queue }),
  setPlaybackStatus: (status) =>
    set((prev) => ({
      ...prev,
      ...status,
    })),
  setVolume: (volume, isMuted) =>
    set((prev) => ({
      volume,
      isMuted: isMuted ?? prev.isMuted,
    })),
}));

export function selectActiveTrack(tracksById: Record<string, LibraryTrack>) {
  const { activeTrackId } = usePlaybackStore.getState();
  if (!activeTrackId) return undefined;
  return tracksById[activeTrackId];
}
