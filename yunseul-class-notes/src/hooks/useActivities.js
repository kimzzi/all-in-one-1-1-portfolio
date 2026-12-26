import { useCallback, useEffect, useState } from 'react';
import { fetchActivities, fetchActivity } from '../lib/activities';

function useRemoteData(request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await request(controller.signal);
        if (!controller.signal.aborted) setResult({ request, attempt, status: 'success', data });
      } catch {
        if (!controller.signal.aborted) setResult({ request, attempt, status: 'error', data: null });
      }
    }

    load();
    return () => controller.abort();
  }, [request, attempt]);

  const retry = () => setAttempt((current) => current + 1);
  if (result?.request !== request || result.attempt !== attempt) {
    return { status: 'loading', data: null, retry };
  }
  return { status: result.status, data: result.data, retry };
}

export function useActivities() {
  return useRemoteData(fetchActivities);
}

export function useActivity(id) {
  const request = useCallback((signal) => fetchActivity(id, signal), [id]);
  return useRemoteData(request);
}
