import { useCallback, useEffect, useReducer, useRef } from 'react';

type State<T> = { status: 'idle' | 'loading' | 'success' | 'error'; data?: T; error?: Error };
type Action<T> =
  | { type: 'load' }
  | { type: 'success'; data: T }
  | { type: 'error'; error: Error }
  | { type: 'reset' };

function reducer<T>(state: State<T>, action: Action<T>): State<T> {
  switch (action.type) {
    case 'load':
      return { status: 'loading', data: state.data };
    case 'success':
      return { status: 'success', data: action.data };
    case 'error':
      return { status: 'error', error: action.error, data: state.data };
    case 'reset':
      return { status: 'idle' };
  }
}

/**
 * Generic async-runner hook. Tracks loading/success/error, supports
 * cancellation via AbortController on re-runs and unmount, and is
 * safe across StrictMode double-invocations.
 */
export function useAsync<T>(
  task: (signal: AbortSignal) => Promise<T>,
  deps: ReadonlyArray<unknown> = [],
  options: { immediate?: boolean } = { immediate: true },
) {
  const [state, dispatch] = useReducer(reducer<T>, { status: 'idle' });
  const aliveRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);

  const run = useCallback(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    dispatch({ type: 'load' });

    task(controller.signal)
      .then((data) => aliveRef.current && dispatch({ type: 'success', data }))
      .catch((err: unknown) => {
        if (!aliveRef.current) return;
        if ((err as Error).name === 'AbortError') return;
        dispatch({ type: 'error', error: err as Error });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    aliveRef.current = true;
    let cleanup: (() => void) | undefined;
    if (options.immediate) cleanup = run();
    return () => {
      aliveRef.current = false;
      cleanup?.();
      abortRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, options.immediate]);

  return { ...state, run, reset: () => dispatch({ type: 'reset' }) } as const;
}
