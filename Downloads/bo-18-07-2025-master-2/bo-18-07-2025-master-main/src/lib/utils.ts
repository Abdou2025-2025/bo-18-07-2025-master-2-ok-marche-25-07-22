import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Supprimer tout ce qui concerne l'API Football (fetchPlayerByName, fetchPlayerById, fetchPlayerStatsRealtime, FOOTBALL_API_KEY, API_PROXY_BASE)

// Utility functions
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
};

export const formatDate = (date: Date | string, format: "short" | "long" | "relative" = "short"): string => {
  const d = new Date(date);
  
  if (format === "relative") {
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `il y a ${days} jour${days > 1 ? "s" : ""}`;
    if (hours > 0) return `il y a ${hours} heure${hours > 1 ? "s" : ""}`;
    if (minutes > 0) return `il y a ${minutes} minute${minutes > 1 ? "s" : ""}`;
    return "maintenant";
  }

  return d.toLocaleDateString("fr-FR", 
    format === "long" 
      ? { year: "numeric", month: "long", day: "numeric" }
      : { year: "numeric", month: "2-digit", day: "2-digit" }
  );
};

// --- TESTS API FOOTBALL ---
if (import.meta.vitest) {
  const { it, expect, vi } = import.meta.vitest;

  it('fetchPlayerByName fetches player data from API', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ response: [{ player: { id: 1, name: 'Test Player' }, statistics: [{}] }] })
    })));
    const data = await fetchPlayerByName('Test Player');
    expect(data.response[0].player.name).toBe('Test Player');
  });

  it('fetchPlayerById fetches player data from API', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ response: [{ player: { id: 2, name: 'Test Player 2' }, statistics: [{}] }] })
    })));
    const data = await fetchPlayerById(2);
    expect(data.response[0].player.id).toBe(2);
  });
}

const SPORTMONKS_API_KEY = import.meta.env.VITE_SPORTMONKS_API_KEY || 'VOTRE_CLE_API_SPORTMONKS';

/**
 * Récupère les stats, probabilités médias ou cotes bookmakers d'un joueur via SportMonks
 * @param {string|number} playerId
 * @param {'stats'|'media'|'bookmaker'} type
 * @returns {Promise<any>} Données demandées
 */
export async function fetchSportMonksPlayerData(playerId: string | number, type: 'stats' | 'media' | 'bookmaker'): Promise<any> {
  const endpoint = `/api/sportmonks/${playerId}/${type}`;
  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.warn(`Failed to fetch SportMonks ${type} for player ${playerId}:`, error);
    return null;
  }
}