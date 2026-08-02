import { useEffect, useState } from "react";
import { CloudRain, Flame, Music, Pause, Play, Radio, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { audioEngine } from "@/lib/audioSynthesis";

type SoundTrack = "none" | "rain" | "fire" | "musicBox" | "kettle";

const TRACKS: { id: SoundTrack; label: string; icon: typeof Music; desc: string }[] = [
  { id: "musicBox", label: "Music Box", icon: Music, desc: "Ghibli-inspired lullaby" },
  { id: "fire", label: "Hearth Fire", icon: Flame, desc: "Calcifer's crackling embers" },
  { id: "rain", label: "Window Rain", icon: CloudRain, desc: "Gentle cottage rainfall" },
  { id: "kettle", label: "Simmering Pot", icon: Sparkles, desc: "Warm kitchen bubbles" },
];

export function KitchenRadio() {
  const [open, setOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<SoundTrack>("none");
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    audioEngine.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  const selectTrack = (track: SoundTrack) => {
    // Stop all
    audioEngine.stopRain();
    audioEngine.stopFire();
    audioEngine.stopKettle();
    audioEngine.stopMusicBox();

    if (activeTrack === track || track === "none") {
      setActiveTrack("none");
      return;
    }

    setActiveTrack(track);

    if (track === "rain") audioEngine.startRain();
    if (track === "fire") audioEngine.startFire();
    if (track === "kettle") audioEngine.startKettle();
    if (track === "musicBox") audioEngine.startMusicBox();
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      {/* Radio Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Cozy Kitchen Radio"
        className={`group flex items-center gap-2.5 rounded-full border border-border px-3.5 py-2 text-xs font-semibold shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 ${
          activeTrack !== "none"
            ? "border-primary/60 bg-primary/15 text-primary shadow-lifted"
            : "bg-card/90 text-foreground hover:border-primary/40"
        }`}
      >
        <div className="relative grid h-6 w-6 place-items-center rounded-full bg-background">
          {activeTrack !== "none" ? (
            <span className="flex items-center gap-0.5">
              <span className="h-3 w-0.5 animate-pulse bg-primary [animation-duration:0.6s]" />
              <span className="h-4 w-0.5 animate-pulse bg-primary [animation-duration:0.4s]" />
              <span className="h-2 w-0.5 animate-pulse bg-primary [animation-duration:0.8s]" />
            </span>
          ) : (
            <Radio className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
          )}
        </div>
        <span className="font-hand hidden text-base text-foreground sm:inline">
          {activeTrack !== "none"
            ? TRACKS.find((t) => t.id === activeTrack)?.label
            : "Cozy Radio"}
        </span>
      </button>

      {/* Expanded Radio Panel */}
      {open && (
        <div className="animate-fade-up absolute bottom-12 left-0 w-[min(19rem,calc(100vw-2rem))] space-y-4 rounded-3xl border border-border bg-card/95 p-4 shadow-lifted backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-primary" />
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Kitchen Radio</h3>
                <p className="font-hand text-xs text-muted-foreground">soothing ambient soundscapes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Sound Track List */}
          <div className="space-y-1.5">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              const isCurrent = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => selectTrack(track.id)}
                  className={`flex w-full items-center justify-between rounded-2xl p-2.5 text-left text-xs transition-all ${
                    isCurrent
                      ? "border border-primary/40 bg-primary/10 text-foreground font-semibold"
                      : "hover:bg-muted/70 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-xl transition-colors ${
                        isCurrent ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-foreground">{track.label}</p>
                      <p className="text-[10px] text-muted-foreground">{track.desc}</p>
                    </div>
                  </div>

                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full transition-colors ${
                      isCurrent ? "bg-primary/20 text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {isCurrent ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-background/50 p-2">
            <button
              onClick={() => setIsMuted((prev) => !prev)}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Toggle mute"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : Math.round(volume * 100)}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value) / 100);
              }}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
            />
            <span className="text-[10px] font-semibold text-muted-foreground">
              {isMuted ? "0%" : `${Math.round(volume * 100)}%`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
