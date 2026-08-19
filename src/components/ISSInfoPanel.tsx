"use client";

interface ISSInfoPanelProps {
  latitude: number;
  longitude: number;
  lastUpdated: Date | null;
  velocity?: number;
}

export default function ISSInfoPanel({
  latitude,
  longitude,
  lastUpdated,
}: ISSInfoPanelProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
          <span className="text-red-400 text-xs font-bold tracking-wider uppercase">
            Live
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/5 border border-white/10 p-3 backdrop-blur-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
            Latitude
          </p>
          <p className="text-lg font-mono font-semibold text-white tabular-nums">
            {latitude.toFixed(4)}°
          </p>
        </div>
        <div className="rounded-xl bg-white/5 border border-white/10 p-3 backdrop-blur-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
            Longitude
          </p>
          <p className="text-lg font-mono font-semibold text-white tabular-nums">
            {longitude.toFixed(4)}°
          </p>
        </div>
      </div>

      {lastUpdated && (
        <div className="rounded-xl bg-white/5 border border-white/10 p-3 backdrop-blur-sm">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
            Last Updated
          </p>
          <p className="text-sm font-medium text-zinc-300">
            {formatTime(lastUpdated)}
          </p>
          <p className="text-xs text-zinc-500">{formatDate(lastUpdated)}</p>
        </div>
      )}

      <div className="rounded-xl bg-blue-500/5 border border-blue-500/20 p-3">
        <p className="text-[10px] uppercase tracking-widest text-blue-400/70 mb-1">
          Orbit Speed
        </p>
        <p className="text-sm font-medium text-blue-300">
          ~27,600 km/h
        </p>
        <p className="text-[10px] text-zinc-500 mt-0.5">
          ~408 km above Earth
        </p>
      </div>
    </div>
  );
}
