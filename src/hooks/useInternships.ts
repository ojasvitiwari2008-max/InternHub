import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchInternships } from '../services/internshipsApi';
import { Internship, LoadStatus } from '../types/internship';

interface UseInternshipsResult {
  internships: Internship[];
  status: LoadStatus;
  errorMessage: string | null;
  retry: () => void;
  simulateError: () => void;
}

export function useInternships(): UseInternshipsResult {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus('loading');
      setErrorMessage(null);

      try {
        const data = await fetchInternships(controller.signal);
        if (!isMountedRef.current || controller.signal.aborted) {
          return;
        }
        setInternships(data);
        setStatus('success');
      } catch (error) {
        if (!isMountedRef.current || controller.signal.aborted) {
          return;
        }
        const message =
          error instanceof Error
            ? error.message
            : "We couldn't load internships. Please try again.";
        setErrorMessage(message);
        setStatus('error');
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  const simulateError = useCallback(() => {
    setErrorMessage("We couldn't load internships. Please try again.");
    setStatus('error');
  }, []);

  return { internships, status, errorMessage, retry, simulateError };
}
