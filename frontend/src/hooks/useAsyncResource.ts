import { useCallback, useEffect, useRef, useState } from 'react';

export interface AsyncResourceState<T> {
  data: T | null;
  initialLoading: boolean;
  refreshing: boolean;
  error: unknown | null;
  reload: () => Promise<void>;
  setData: React.Dispatch<React.SetStateAction<T | null>>;
}

/**
 * Gerencia carregamento inicial, recarregamento em segundo plano preservando os dados atuais,
 * prevenção de corrida entre chamadas e limpeza segura ao desmontar.
 */
export function useAsyncResource<T>(
  fetcher: () => Promise<T>,
  deps: React.DependencyList = [],
  enabled = true
): AsyncResourceState<T> {
  const [data, setData] = useState<T | null>(null);
  const [initialLoading, setInitialLoading] = useState<boolean>(enabled);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<unknown | null>(null);

  const hasLoadedRef = useRef(false);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const execute = useCallback(async () => {
    if (!enabled) return;
    const reqId = ++requestIdRef.current;

    if (hasLoadedRef.current) {
      setRefreshing(true);
    } else {
      setInitialLoading(true);
    }

    try {
      const next = await fetcher();
      if (!mountedRef.current || reqId !== requestIdRef.current) return;
      hasLoadedRef.current = true;
      setData(next);
      setError(null);
    } catch (err) {
      if (!mountedRef.current || reqId !== requestIdRef.current) return;
      setError(err);
    } finally {
      if (mountedRef.current && reqId === requestIdRef.current) {
        setInitialLoading(false);
        setRefreshing(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);

  useEffect(() => {
    void execute();
  }, [execute]);

  return {
    data,
    initialLoading,
    refreshing,
    error,
    reload: execute,
    setData,
  };
}
