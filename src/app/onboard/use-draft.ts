import { useCallback, useEffect, useRef, useState } from "react";
import { checkLink, customRow, isPreset, linksToSave, looksPasted, patchRow, platformSlug, presetRow, rowsFromDraft, startRows, type Draft, type Row } from "./draft";

const SAVE_DELAY = 600;

/** The set-up in progress: kept on the server under a cookie until the host signs up. */
export function useDraft() {
  const [name, setNameState] = useState("");
  const [rows, setRows] = useState<Row[]>(startRows);
  const [feedSlug, setFeedSlug] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [dirty, setDirty] = useState(false);
  const saving = useRef<Promise<boolean>>(Promise.resolve(true));

  useEffect(() => {
    let gone = false;
    const phone = window.matchMedia("(max-width: 640px)").matches;
    fetch("/api/onboard")
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null)
      .then((data: { draft: Draft | null } | null) => {
        if (gone) return;
        if (data?.draft) {
          setNameState(data.draft.propertyName);
          setFeedSlug(data.draft.feedSlug);
        }
        const loaded = rowsFromDraft(data?.draft?.links ?? []);
        setRows(phone ? loaded.map((row) => ({ ...row, open: false })) : loaded);
        setReady(true);
      });
    return () => { gone = true; };
  }, []);

  // Saves go one after another: two at once would each create a draft of their own.
  const save = useCallback(() => {
    const body = JSON.stringify({ propertyName: name.trim(), links: linksToSave(rows) });
    saving.current = saving.current.then(async () => {
      try {
        const response = await fetch("/api/onboard", { method: "POST", headers: { "Content-Type": "application/json" }, body });
        if (!response.ok) return false;
        const data = (await response.json()) as { draft?: Draft };
        if (data.draft?.feedSlug) setFeedSlug(data.draft.feedSlug);
        return true;
      } catch {
        return false;
      }
    });
    return saving.current;
  }, [name, rows]);

  useEffect(() => {
    if (!dirty) return;
    const timer = setTimeout(save, SAVE_DELAY);
    return () => clearTimeout(timer);
  }, [dirty, save]);

  const change = (next: (rows: Row[]) => Row[]) => {
    setDirty(true);
    setRows(next);
  };

  const check = async (id: string, url: string) => {
    change((all) => patchRow(all, id, { url, state: "testing", reason: undefined }));
    const result = await checkLink(url.trim());
    change((all) => (all.find((row) => row.id === id)?.url === url
      ? patchRow(all, id, { ...result, ...(result.state === "valid" ? { open: true, step: "give" } : { step: "take" }) })
      : all));
  };

  return {
    name, rows, feedSlug, ready, save, check,
    setName: (value: string) => { setDirty(true); setNameState(value); },
    setUrl: (row: Row, url: string) => {
      if (looksPasted(row.url, url)) return void check(row.id, url);
      change((all) => patchRow(all, row.id, { url, state: url.trim() ? "fresh" : "empty", reason: undefined, step: "take" }));
    },
    setPlatformName: (row: Row, value: string) => change((all) => patchRow(all, row.id, { name: value, platform: platformSlug(value, row, all) })),
    patch: (id: string, patch: Partial<Row>) => setRows((all) => patchRow(all, id, patch)),
    paint: (id: string, swatch: Row["swatch"]) => change((all) => patchRow(all, id, { swatch })),
    add: () => setRows((all) => { const row = customRow(all); return [...all.map((other) => ({ ...other, open: false })), row]; }),
    remove: (row: Row) => change((all) => (isPreset(row.platform)
      ? all.map((other) => (other.id === row.id && isPreset(row.platform) ? presetRow(row.platform) : other))
      : all.filter((other) => other.id !== row.id))),
  };
}
