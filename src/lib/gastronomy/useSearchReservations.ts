import { useEffect, useState } from 'react';
import { RESERVATION_CATALOG, type ReservationRecord } from '../../constants/reservationCatalog';
import { hydrateReservationPageData } from '../tasteBuddySupabase';

const empty: ReservationRecord[] = [];

export function useSearchReservations(owner: string | null, active: boolean) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{
    owner: string; attempt: number; rows: ReservationRecord[]; error?: string;
  } | null>(null);
  useEffect(() => {
    if (!owner || !active) {
      setResult(null);
      return;
    }
    let current = true;
    setResult(null);
    hydrateReservationPageData({ seedIfEmpty: false, expectedOwner: owner }).then(
      data => { if (current) setResult({ owner, attempt, rows: data.reservations }); },
      () => { if (current) setResult({ owner, attempt, rows: empty, error: '이 계정의 예약 정보를 불러오지 못했어요.' }); },
    );
    return () => { current = false; };
  }, [owner, active, attempt]);
  const visible = active && result?.owner === owner && result?.attempt === attempt ? result : null;
  return {
    rows: owner ? visible?.rows ?? empty : RESERVATION_CATALOG,
    loading: active && !!owner && !visible,
    error: visible?.error,
    retry: () => setAttempt(value => value + 1),
  };
}
