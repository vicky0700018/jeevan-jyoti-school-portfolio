import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { defaultData } from "./defaults";
import { LIST_KEYS, SINGLE_KEYS } from "./types";
import type { Enquiry, Fields, ListKey, Row, SingleKey, SiteData } from "./types";

export const STORAGE_KEY = "jjgs-site-data-v1";

export type SaveResult = { ok: true } | { ok: false; error: string };

const FULL_MESSAGE =
  "This browser's storage is full, so the change was not saved. Use a smaller image or an image URL instead of an upload.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Merge whatever is in storage over the demo data, so missing or damaged parts fall back safely. */
export function mergeStored(raw: string | null): SiteData {
  if (!raw) return defaultData;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return defaultData;
  }
  if (!isRecord(parsed)) return defaultData;
  const out: Record<string, unknown> = { ...defaultData };
  for (const key of SINGLE_KEYS) {
    const value = parsed[key];
    if (isRecord(value)) out[key] = { ...defaultData[key], ...value };
  }
  for (const key of LIST_KEYS) {
    const value = parsed[key];
    if (Array.isArray(value)) out[key] = value.filter(isRecord);
  }
  return out as SiteData;
}

type Store = {
  data: SiteData;
  /** False until the browser's saved copy has been read. */
  ready: boolean;
  saveSingle: (key: SingleKey, values: Fields) => SaveResult;
  saveList: (key: ListKey, rows: Row[]) => SaveResult;
  addEnquiry: (enquiry: Enquiry) => SaveResult;
  reset: () => SaveResult;
};

const StoreContext = createContext<Store | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [ready, setReady] = useState(false);
  const latest = useRef(data);

  useEffect(() => {
    const read = () => {
      let raw: string | null = null;
      try {
        raw = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        raw = null;
      }
      const next = mergeStored(raw);
      latest.current = next;
      setData(next);
    };
    read();
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) read();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((next: SiteData): SaveResult => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return { ok: false, error: FULL_MESSAGE };
    }
    latest.current = next;
    setData(next);
    return { ok: true };
  }, []);

  const store = useMemo<Store>(
    () => ({
      data,
      ready,
      saveSingle: (key, values) =>
        commit({ ...latest.current, [key]: { ...latest.current[key], ...values } } as SiteData),
      saveList: (key, rows) => commit({ ...latest.current, [key]: rows } as SiteData),
      addEnquiry: (enquiry) =>
        commit({ ...latest.current, enquiries: [enquiry, ...latest.current.enquiries] }),
      reset: () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          return { ok: false, error: "Could not clear this browser's saved data." };
        }
        latest.current = defaultData;
        setData(defaultData);
        return { ok: true };
      },
    }),
    [data, ready, commit],
  );

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useSite(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useSite must be used inside SiteDataProvider");
  return store;
}
