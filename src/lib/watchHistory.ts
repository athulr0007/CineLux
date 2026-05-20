import { useEffect, useState } from "react";
import type { MediaItem } from "@/data/catalog";

const KEY = "nova:continue-watching";
const MAX = 20;

export interface WatchEntry {
  item: MediaItem;
  watchedAt: number;
  season?: number;
  episode?: number;
}

const read = (): WatchEntry[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const write = (list: WatchEntry[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* quota */ }
  window.dispatchEvent(new Event("nova:watch-updated"));
};

export const recordWatch = (item: MediaItem, season?: number, episode?: number) => {
  const list = read().filter((e) => e.item.id !== item.id);
  list.unshift({ item, watchedAt: Date.now(), season, episode });
  write(list.slice(0, MAX));
};

export const removeWatch = (id: string) => {
  write(read().filter((e) => e.item.id !== id));
};

export const clearWatchHistory = () => write([]);

export const useWatchHistory = () => {
  const [list, setList] = useState<WatchEntry[]>(() => read());
  useEffect(() => {
    const sync = () => setList(read());
    window.addEventListener("nova:watch-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("nova:watch-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return list;
};