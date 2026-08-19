"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import ISSInfoPanel from "@/components/ISSInfoPanel";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

const ISSMap = dynamic(() => import("@/components/ISSMap"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-gray-950">
      <div className="w-10 h-10 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin"></div>
    </div>
  ),
});

interface ISSPosition {
  latitude: number;
  longitude: number;
}

export default function Home() {
  const [position, setPosition] = useState<ISSPosition | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchRef = useRef<() => Promise<void>>(undefined);

  const fetchISSPosition = useCallback(async () => {
    try {
      const response = await fetch(
        "https://api.wheretheiss.at/v1/satellites/25544"
      );

      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }

      const data = await response.json();
      setPosition({ latitude: data.latitude, longitude: data.longitude });
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRef.current = fetchISSPosition;
  }, [fetchISSPosition]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchISSPosition();
    const interval = setInterval(() => fetchRef.current?.(), 60000);
    return () => clearInterval(interval);
  }, [fetchISSPosition]);

  return (
    <div className="flex flex-col h-screen bg-gray-950">
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 text-blue-400"
            >
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-semibold text-white leading-tight">
              ISS Tracker
            </h1>
            <p className="text-[10px] sm:text-xs text-zinc-500 hidden sm:block">
              International Space Station
            </p>
          </div>
        </div>

        {!loading && position && (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                Auto-refresh
              </span>
              <span className="text-xs text-zinc-400 font-mono">60s</span>
            </div>
          </div>
        )}
      </header>

      <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
        <aside className="w-full lg:w-80 xl:w-96 shrink-0 p-4 border-b lg:border-b-0 lg:border-r border-white/5 bg-gray-950/50 backdrop-blur-xl z-10 overflow-y-auto">
          {loading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchISSPosition} />
          ) : position ? (
            <ISSInfoPanel
              latitude={position.latitude}
              longitude={position.longitude}
              lastUpdated={lastUpdated}
            />
          ) : null}
        </aside>

        <main className="flex-1 relative min-h-[50vh] lg:min-h-0">
          {position ? (
            <ISSMap
              latitude={position.latitude}
              longitude={position.longitude}
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-950">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-8 h-8 text-zinc-600"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-zinc-500 text-sm">Waiting for position data</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
