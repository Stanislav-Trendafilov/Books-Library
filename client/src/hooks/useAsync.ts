import { useEffect, type DependencyList } from "react";

export function useAsync<P>(
  action: () => Promise<P>,
  callback: (res: P) => void,
  dependencies?: DependencyList,
  onLoadingChange?: (isLoading: boolean) => void,
  onError?: (err: unknown) => void,
) {
  useEffect(() => {
    let isCancelled = false;

    (async () => {
      onLoadingChange?.(true);

      try {
        const res = await action();

        if (isCancelled) {
          return;
        }

        callback(res);
      } catch (err) {
        if (!isCancelled) {
          onError?.(err);
        }
      } finally {
        if (!isCancelled) onLoadingChange?.(false);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, dependencies);
}
