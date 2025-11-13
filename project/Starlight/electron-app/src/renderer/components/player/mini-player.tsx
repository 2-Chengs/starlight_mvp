import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

export interface MiniPlayerTrack {
  id: string;
  title: string;
  artist: string;
  artwork?: string | null;
  durationMs?: number | null;
}

interface MiniPlayerProps {
  track: MiniPlayerTrack;
  isPlaying: boolean;
  positionMs: number;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (value: number) => void;
}

export function MiniPlayer({
  track,
  isPlaying,
  positionMs,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
}: MiniPlayerProps) {
  const progress = useMemo(() => {
    if (!track.durationMs || track.durationMs <= 0) return [0];
    return [Math.min(Math.max(positionMs / track.durationMs, 0), 1) * 100];
  }, [positionMs, track.durationMs]);

  const handleSeek = (values: number[]) => {
    if (!track.durationMs || track.durationMs <= 0) return;
    onSeek((values[0] / 100) * track.durationMs);
  };

  return (
    <footer className="flex w-full items-center gap-6 border-t border-border/60 bg-card/70 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-md bg-muted text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {initials(track.title)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{track.title}</p>
          <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
        </div>
      </div>

      <div className="flex w-full max-w-xl flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onPrev} aria-label="Previous track">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={onNext} aria-label="Next track">
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex w-full items-center gap-3 text-xs text-muted-foreground">
          <span className="tabular-nums">{formatTime(positionMs)}</span>
          <Slider value={progress} onValueChange={handleSeek} className="flex-1" aria-label="Seek" />
          <span className="tabular-nums">{formatTime(track.durationMs ?? 0)}</span>
        </div>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <Volume2 className="h-4 w-4 text-muted-foreground" />
        <Slider className="w-24" defaultValue={[80]} aria-label="Volume" />
      </div>
    </footer>
  );
}

function initials(title?: string) {
  if (!title) return '??';
  return title
    .split(' ')
    .map((word) => word[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function formatTime(ms: number) {
  if (!Number.isFinite(ms) || ms <= 0) return '0:00';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(1, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}
