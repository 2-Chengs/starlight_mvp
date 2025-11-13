import { useEffect, useMemo, useState, type SVGProps } from 'react';
import { Virtuoso } from 'react-virtuoso';
import {
  ListMusic,
  MoreVertical,
  Music2,
  Plus,
  Search,
  Settings,
  Shuffle,
  Trash2,
  UploadCloud,
} from 'lucide-react';

import { MiniPlayer } from '@/components/player/mini-player';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  LibraryTrack,
  useLibraryStore,
  usePlaylistStore,
  usePlaybackStore,
  useTrackIds,
  useTracksById,
} from '@/state';

const sampleTracks: LibraryTrack[] = [
  { id: '1', title: 'Golden Hour', artist: 'Kacey Musgraves', album: 'Golden Hour', durationMs: 210_000 },
  { id: '2', title: 'Midnight City', artist: 'M83', album: "Hurry Up, We're Dreaming", durationMs: 244_000 },
  { id: '3', title: 'The Less I Know The Better', artist: 'Tame Impala', album: 'Currents', durationMs: 218_000 },
  { id: '4', title: 'Motion Sickness', artist: 'Phoebe Bridgers', album: 'Stranger in the Alps', durationMs: 251_000 },
  { id: '5', title: 'Dreams', artist: 'Fleetwood Mac', album: 'Rumours', durationMs: 257_000 },
  { id: '6', title: 'Lost in Yesterday', artist: 'Tame Impala', album: 'The Slow Rush', durationMs: 272_000 },
];

const samplePlaylists = [
  { id: 'p1', name: 'Morning Focus', trackCount: 28 },
  { id: 'p2', name: 'Night Drive', trackCount: 34 },
  { id: 'p3', name: 'Deep Work', trackCount: 18 },
  { id: 'p4', name: 'Warm Synthwave', trackCount: 22 },
  { id: 'p5', name: 'Chill Sunday', trackCount: 19 },
  { id: 'p6', name: 'Indie Discoveries', trackCount: 41 },
];

const navTabs: Array<{ id: string; label: string }> = [
  { id: 'library', label: 'Library' },
  { id: 'artists', label: 'Artists' },
  { id: 'albums', label: 'Albums' },
  { id: 'folders', label: 'Folders' },
];

export function App() {
  const [activeTab, setActiveTab] = useState('library');
  const trackIds = useTrackIds();
  const tracksById = useTracksById();
  const playlists = usePlaylistStore((state) => state.playlists);
  const setLibrary = useLibraryStore((state) => state.setLibrary);
  const setPlaylists = usePlaylistStore((state) => state.setPlaylists);
  const setQueue = usePlaybackStore((state) => state.setQueue);
  const setActiveTrackId = usePlaybackStore((state) => state.setActiveTrack);
  const setPlaybackStatus = usePlaybackStore((state) => state.setPlaybackStatus);
  const activeTrackId = usePlaybackStore((state) => state.activeTrackId);
  const isPlaying = usePlaybackStore((state) => state.isPlaying);
  const positionMs = usePlaybackStore((state) => state.positionMs);

  useEffect(() => {
    setLibrary(sampleTracks);
    setPlaylists(samplePlaylists);
    setQueue(sampleTracks.map((track) => track.id));
    setActiveTrackId(sampleTracks[0]?.id);
    setPlaybackStatus({ positionMs: 42_000, isPlaying: false });
    // We intentionally seed demo data once for development.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeTrack = activeTrackId ? tracksById[activeTrackId] : undefined;

  const librarySummary = useMemo(() => {
    const artists = new Set<string>();
    for (const id of trackIds) {
      const track = tracksById[id];
      if (track) {
        artists.add(track.artist);
      }
    }
    return {
      totalTracks: trackIds.length,
      totalArtists: artists.size,
    };
  }, [trackIds, tracksById]);

  const handlePlayTrack = (trackId: string) => {
    if (!tracksById[trackId]) return;
    setActiveTrackId(trackId);
    setPlaybackStatus({ positionMs: 0, isPlaying: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden w-64 flex-col border-r border-border/60 bg-card/40 backdrop-blur md:flex">
          <div className="px-6 py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">Starlight</p>
            <h1 className="mt-2 text-2xl font-bold">Library</h1>
          </div>

          <nav className="flex flex-1 flex-col gap-1 px-3">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary ring-1 ring-primary/30'
                    : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                )}
              >
                {tab.label}
                {tab.id === 'library' && (
                  <span className="text-xs text-muted-foreground">{librarySummary.totalTracks}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="border-t border-border/60 px-4 py-4">
            <div className="rounded-lg border border-dashed border-border/70 bg-card/30 p-4 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">Scan folders</p>
              <p className="mt-1 leading-relaxed">
                Add new directories to bring your library in sync. We will remember your preferences for next time.
              </p>
              <Button className="mt-3 w-full" variant="secondary">
                <UploadCloud className="mr-2 h-4 w-4" /> Import folder
              </Button>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 bg-background/80 px-6 py-5 backdrop-blur supports-[backdrop-filter]:bg-background/40">
            <div className="space-y-1">
              <h2 className="text-3xl font-semibold tracking-tight">Your Library</h2>
              <p className="text-sm text-muted-foreground">
                {librarySummary.totalTracks} tracks • {librarySummary.totalArtists} artists. Fresh scan completed 2h ago.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <Search className="h-4 w-4" />
                Search
              </Button>
              <Button variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                New playlist
              </Button>
              <Button className="gap-2">
                <Shuffle className="h-4 w-4" />
                Shuffle all
              </Button>
            </div>
          </header>

          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="grid gap-6 px-6 py-6 lg:grid-cols-[3fr_2fr]">
              <div className="flex flex-col gap-6">
                <div className="rounded-xl border border-border/60 bg-card/40 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Recently added</h3>
                      <p className="text-sm text-muted-foreground">Jump back into what you just imported.</p>
                    </div>
                    <Button variant="ghost" size="icon" aria-label="More options">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                  <ScrollArea className="mt-5 h-72 pr-4">
                    <div className="space-y-2">
                      <Virtuoso
                        data={trackIds}
                        style={{ height: '100%' }}
                        itemContent={(_, trackId) => {
                          const track = tracksById[trackId];
                          if (!track) return null;
                          return (
                            <TrackRow
                              key={track.id}
                              track={track}
                              isActive={activeTrackId === track.id}
                              onPlay={() => handlePlayTrack(track.id)}
                              onDelete={() => null}
                            />
                          );
                        }}
                      />
                    </div>
                  </ScrollArea>
                </div>

                <div className="rounded-xl border border-border/60 bg-card/40 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">System playlists</h3>
                      <p className="text-sm text-muted-foreground">Auto-curated views ready out of the box.</p>
                    </div>
                    <Button variant="ghost" size="icon" aria-label="Settings">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <PlaylistCard title="Favourites" description="Tracks you've hearted" />
                    <PlaylistCard title="High bitrate" description="Lossless and high-quality imports" />
                  </div>
                </div>
              </div>

              <aside className="flex flex-col gap-6">
                <div className="rounded-xl border border-border/60 bg-card/40 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Pinned playlists</h3>
                    <Button variant="ghost" size="icon" aria-label="Create playlist">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {playlists.slice(0, 4).map((playlist) => (
                      <div
                        key={playlist.id}
                        className="flex items-center justify-between rounded-lg border border-border/50 bg-card/60 px-3 py-3"
                      >
                        <div>
                          <p className="font-medium text-foreground">{playlist.name}</p>
                          <p className="text-xs text-muted-foreground">{playlist.trackCount} tracks</p>
                        </div>
                        <Button variant="ghost" size="icon" aria-label="Open playlist">
                          <Music2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-sm text-muted-foreground">
                  <p className="text-sm font-semibold text-foreground">Storage snapshot</p>
                  <ul className="mt-3 space-y-2">
                    <li className="flex items-center justify-between">
                      <span>Library size</span>
                      <span className="font-medium text-foreground">58.2 GB</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Average bitrate</span>
                      <span className="font-medium text-foreground">289 kbps</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Duplicates flagged</span>
                      <span className="font-medium text-foreground">12</span>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>

      {activeTrack && (
        <MiniPlayer
          track={activeTrack}
          isPlaying={isPlaying}
          positionMs={positionMs}
          onTogglePlay={() =>
            setPlaybackStatus({ isPlaying: !isPlaying })
          }
          onPrev={() => null}
          onNext={() => null}
          onSeek={(value: number) => setPlaybackStatus({ positionMs: value })}
        />
      )}
    </div>
  );
}

interface TrackRowProps {
  track: LibraryTrack;
  isActive: boolean;
  onPlay: () => void;
  onDelete: () => void;
}

function TrackRow({ track, isActive, onPlay, onDelete }: TrackRowProps) {
  return (
    <div
      className={cn(
        'group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-transparent px-3 py-2 transition-colors',
        isActive ? 'border-primary/30 bg-primary/10 text-primary' : 'hover:bg-muted/60'
      )}
    >
      <button
        type="button"
        onClick={onPlay}
        className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary transition group-hover:bg-primary/20"
        aria-label="Play track"
      >
        <PlayIcon className="h-4 w-4" />
      </button>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{track.title}</p>
        <p className="truncate text-xs text-muted-foreground">
          {track.artist} • {track.album}
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="tabular-nums text-foreground/80">{formatDuration(track.durationMs)}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
          onClick={onDelete}
          aria-label="Delete track"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

function PlaylistCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/50 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        <ListMusic className="h-4 w-4" />
      </div>
      <p className="mt-4 text-sm font-semibold text-foreground">{title}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
      <Button variant="ghost" size="sm" className="mt-4 px-2 text-xs">
        View playlist
      </Button>
    </div>
  );
}

function formatDuration(durationMs?: number | null) {
  if (!durationMs) return '—';
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7 4.27v15.46c0 .6.65.97 1.17.66l11.27-7.73a.79.79 0 0 0 0-1.32L8.17 3.61C7.65 3.3 7 3.67 7 4.27Z" />
    </svg>
  );
}

export default App;
