import { useState, useCallback, useRef } from 'react';
import { supabase } from '@/lib/supabase';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

interface UseOptimizedSupabaseOptions {
  cacheDuration?: number; // en millisecondes
  retryAttempts?: number;
  retryDelay?: number;
}

export function useOptimizedSupabase<T = any>(options: UseOptimizedSupabaseOptions = {}) {
  const {
    cacheDuration = 5 * 60 * 1000, // 5 minutes par défaut
    retryAttempts = 3,
    retryDelay = 1000
  } = options;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cache = useRef<Map<string, CacheEntry<T>>>(new Map());
  const abortController = useRef<AbortController | null>(null);

  const getCachedData = useCallback((key: string): T | null => {
    const entry = cache.current.get(key);
    if (entry && Date.now() < entry.expiresAt) {
      return entry.data;
    }
    if (entry) {
      cache.current.delete(key);
    }
    return null;
  }, []);

  const setCachedData = useCallback((key: string, data: T) => {
    cache.current.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + cacheDuration
    });
  }, [cacheDuration]);

  const clearCache = useCallback(() => {
    cache.current.clear();
  }, []);

  const invalidateCache = useCallback((key?: string) => {
    if (key) {
      cache.current.delete(key);
    } else {
      cache.current.clear();
    }
  }, []);

  const executeQuery = useCallback(async <R = T>(
    queryFn: () => Promise<{ data: R | null; error: any }>,
    cacheKey?: string,
    forceRefresh = false
  ): Promise<R | null> => {
    // Vérifier le cache si pas de force refresh
    if (cacheKey && !forceRefresh) {
      const cached = getCachedData(cacheKey);
      if (cached) {
        return cached as R;
      }
    }

    // Annuler la requête précédente si elle existe
    if (abortController.current) {
      abortController.current.abort();
    }
    abortController.current = new AbortController();

    setLoading(true);
    setError(null);

    let lastError: any;
    
    for (let attempt = 1; attempt <= retryAttempts; attempt++) {
      try {
        const result = await queryFn();
        
        if (result.error) {
          throw result.error;
        }

        // Mettre en cache si on a une clé
        if (cacheKey && result.data) {
          setCachedData(cacheKey, result.data as T);
        }

        setLoading(false);
        return result.data;
      } catch (err: any) {
        lastError = err;
        
        // Si c'est une annulation, ne pas retry
        if (err.name === 'AbortError') {
          break;
        }

        // Si ce n'est pas le dernier essai, attendre avant de retry
        if (attempt < retryAttempts) {
          await new Promise(resolve => setTimeout(resolve, retryDelay * attempt));
        }
      }
    }

    setError(lastError?.message || 'Une erreur est survenue');
    setLoading(false);
    return null;
  }, [getCachedData, setCachedData, retryAttempts, retryDelay]);

  const cancelRequest = useCallback(() => {
    if (abortController.current) {
      abortController.current.abort();
    }
  }, []);

  return {
    loading,
    error,
    executeQuery,
    clearCache,
    invalidateCache,
    cancelRequest
  };
}

// Hook spécialisé pour les posts optimisés
export function useOptimizedPosts() {
  const { executeQuery, loading, error, invalidateCache } = useOptimizedSupabase({
    cacheDuration: 2 * 60 * 1000, // 2 minutes pour les posts
    retryAttempts: 2
  });

  const loadPosts = useCallback(async (page: number = 0, pageSize: number = 10) => {
    const cacheKey = `posts_page_${page}_size_${pageSize}`;
    
    return executeQuery(
      async () => {
        const from = page * pageSize;
        const to = from + pageSize - 1;

        return supabase
          .from('user_posts')
          .select('*')
          .order('created_at', { ascending: false })
          .range(from, to);
      },
      cacheKey
    );
  }, [executeQuery]);

  const refreshPosts = useCallback(() => {
    invalidateCache(); // Invalider tout le cache des posts
  }, [invalidateCache]);

  return {
    loadPosts,
    refreshPosts,
    loading,
    error
  };
} 