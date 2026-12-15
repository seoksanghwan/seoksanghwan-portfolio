'use client';

import { useSyncExternalStore } from 'react';
import { getServiceLogYear, SERVICE_LOG_START_YEAR } from '@/lib/consts/service-log';

function subscribe(onChange: () => void) {
  const interval = window.setInterval(onChange, 60_000);
  document.addEventListener('visibilitychange', onChange);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener('visibilitychange', onChange);
  };
}

export function ServiceLogYear({ initialYear, range = false }: { initialYear: number; range?: boolean }) {
  const year = useSyncExternalStore(subscribe, getServiceLogYear, () => initialYear);
  return <>{range ? `${SERVICE_LOG_START_YEAR}–${year}` : year}</>;
}
