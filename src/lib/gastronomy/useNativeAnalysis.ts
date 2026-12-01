import { useEffect, useMemo, useState } from "react";
import type { NativeRecord } from "./nativeRecord";
import type { NativeAnalysisSnapshot } from "./nativeAnalysis";
import { useNativeJournal } from "./useNativeJournal";
export function useNativePalateData(owner: string, active = true) {
  const journal = useNativeJournal(owner, active);
  const analysis = useNativeAnalysis(journal.entries, owner, active && journal.canEdit);
  return { journal, analysis };
}
export type NativePalateData = ReturnType<typeof useNativePalateData>;
export function useNativeAnalysis(
  entries: NativeRecord[],
  owner: string,
  ready: boolean,
) {
  const key = useMemo(() => ready ? JSON.stringify(entries) : null, [entries, ready]);
  const [attempt, setAttempt] = useState(0);
  const [value, setValue] = useState<{
    owner: string;
    key: string;
    snapshot?: NativeAnalysisSnapshot;
    error?: string;
  } | null>(null);
  useEffect(() => {
    if (key === null) return;
    let worker: Worker;
    try {
      worker = new Worker(
        new URL("./nativeAnalysis.worker.ts", import.meta.url),
        { type: "module" },
      );
      worker.onmessage = ({ data }) => {
        setValue({ owner, key, ...data });
        worker.terminate();
      };
      worker.onerror = () => {
        setValue({
          owner,
          key,
          error: "분석을 불러오지 못했어요. 다시 시도해 주세요.",
        });
        worker.terminate();
      };
      worker.postMessage(key);
    } catch {
      setValue({
        owner,
        key,
        error: "이 브라우저에서 분석을 시작하지 못했어요.",
      });
    }
    return () => worker?.terminate();
  }, [key, owner, attempt]);
  const current = ready && value?.owner === owner && value.key === key ? value : null;
  return {
    owner: current?.owner ?? null,
    snapshot: current?.snapshot,
    error: current?.error,
    updating: ready && !current,
    retry: () => { setValue(null); setAttempt(value => value + 1); },
  };
}
