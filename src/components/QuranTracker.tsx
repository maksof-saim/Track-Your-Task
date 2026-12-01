"use client";

import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n/client";
import { SURAHS, TOTAL_AYAHS, type SurahMeta } from "@/lib/quranMeta";

type Status = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

type Row = {
  surah: number;
  status: Status;
  lastAyah: number | null;
  memorized: boolean;
  updatedAt: string | null;
};

type Filter = "ALL" | Status | "MEMORIZED";

const emptyRow = (surah: number): Row => ({
  surah,
  status: "NOT_STARTED",
  lastAyah: null,
  memorized: false,
  updatedAt: null,
});

const badgeClass = (status: Status) => {
  if (status === "COMPLETED") return "bg-primary-500 text-white";
  if (status === "IN_PROGRESS") return "bg-primary-50 text-primary-600";
  return "bg-surface-muted text-foreground/50";
};

const SurahRow = memo(function SurahRow({
  meta,
  row,
  pending,
  hasRecord,
  highlighted,
  draft,
  onStatus,
  onMemorized,
  onDraft,
  onAyahCommit,
  onClear,
}: {
  meta: SurahMeta;
  row: Row;
  pending: boolean;
  hasRecord: boolean;
  highlighted: boolean;
  draft: string | undefined;
  onStatus: (surah: number, status: Status) => void;
  onMemorized: (surah: number, memorized: boolean) => void;
  onDraft: (surah: number, value: string) => void;
  onAyahCommit: (surah: number, maxAyah: number) => void;
  onClear: (surah: number) => void;
}) {
  const { t } = useI18n();

  return (
    <li
      id={`surah-${row.surah}`}
      className={`scroll-mt-24 rounded-xl border bg-surface p-3 transition-opacity sm:p-3.5 ${
        pending ? "opacity-60" : ""
      } ${row.status === "COMPLETED" ? "border-primary-300/70" : "border-border"} ${
        highlighted ? "ring-2 ring-primary-300" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${badgeClass(
            row.status,
          )}`}
        >
          {meta.number}
        </span>
        <div className="flex min-w-0 flex-1 items-baseline gap-2">
          <p className="truncate text-sm font-medium text-foreground">{meta.name}</p>
          <span className="shrink-0 text-xs text-foreground/45">{t.quran.ayahs(meta.ayahs)}</span>
        </div>
        <span dir="rtl" lang="ar" className="shrink-0 text-base text-foreground/70">
          {meta.arabic}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/60 pt-2.5">
        <select
          value={row.status}
          onChange={(event) => onStatus(row.surah, event.target.value as Status)}
          aria-label={`${meta.name} — ${t.quran.statusLabel}`}
          disabled={pending}
          className="h-8 rounded-lg border border-border bg-surface px-2 text-xs text-foreground outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        >
          <option value="NOT_STARTED">{t.quran.statuses.NOT_STARTED}</option>
          <option value="IN_PROGRESS">{t.quran.statuses.IN_PROGRESS}</option>
          <option value="COMPLETED">{t.quran.statuses.COMPLETED}</option>
        </select>

        {row.status === "IN_PROGRESS" && (
          <label className="flex items-center gap-1.5 text-xs text-foreground/60">
            {t.quran.lastAyah}
            <input
              type="number"
              min={0}
              max={meta.ayahs}
              inputMode="numeric"
              value={draft ?? String(row.lastAyah ?? "")}
              onChange={(event) => onDraft(row.surah, event.target.value)}
              onBlur={() => onAyahCommit(row.surah, meta.ayahs)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              placeholder={t.quran.lastAyahPlaceholder}
              aria-label={`${meta.name} — ${t.quran.lastAyah}`}
              className="h-8 w-16 rounded-lg border border-border bg-surface px-2 text-xs text-foreground outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
            <span className="text-foreground/40">/ {meta.ayahs}</span>
          </label>
        )}

        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-foreground/65">
          <input
            type="checkbox"
            checked={row.memorized}
            disabled={pending}
            onChange={(event) => onMemorized(row.surah, event.target.checked)}
            className="h-4 w-4 rounded border-border text-primary-500 focus:ring-primary-300"
          />
          {t.quran.memorized}
        </label>

        {hasRecord && (
          <button
            type="button"
            onClick={() => onClear(row.surah)}
            className="ms-auto text-xs font-medium text-foreground/40 hover:text-status-qaza hover:underline"
          >
            {t.quran.clear}
          </button>
        )}
      </div>
    </li>
  );
});

export default function QuranTracker() {
  const { t } = useI18n();
  const [rows, setRows] = useState<Row[]>([]);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [saving, setSaving] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const highlightTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
    };
  }, []);

  const rowsRef = useRef<Row[]>([]);
  const draftsRef = useRef<Record<number, string>>({});
  useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);
  useEffect(() => {
    draftsRef.current = drafts;
  }, [drafts]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch("/api/quran")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const items: Row[] = data.items ?? [];
        const bySurah = new Map(items.map((item) => [item.surah, item]));
        setRows(SURAHS.map((meta) => bySurah.get(meta.number) ?? emptyRow(meta.number)));
        setSaved(new Set(items.map((item) => item.surah)));
        setLoadError(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // The dictionary is stable for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadToken]);

  const save = useCallback(
    async (surah: number, patch: Partial<Pick<Row, "status" | "lastAyah" | "memorized">>) => {
      const before = rowsRef.current.find((row) => row.surah === surah);
      if (!before) return;
      const next = { ...before, ...patch, updatedAt: new Date().toISOString() };
      setRows((prev) => prev.map((row) => (row.surah === surah ? next : row)));
      setSaving((prev) => new Set(prev).add(surah));

      try {
        const res = await fetch("/api/quran", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ surah, ...patch }),
        });
        if (!res.ok) throw new Error("Request failed");
        setSaved((prev) => new Set(prev).add(surah));
      } catch {
        setRows((prev) => prev.map((row) => (row.surah === surah ? before : row)));
        toast.error(t.quran.toast.saveFail, { description: t.quran.toast.saveFailHint });
      } finally {
        setSaving((prev) => {
          const nextSet = new Set(prev);
          nextSet.delete(surah);
          return nextSet;
        });
      }
    },
    [t],
  );

  const handleStatus = useCallback(
    (surah: number, status: Status) => {
      save(surah, status === "NOT_STARTED" ? { status, lastAyah: null } : { status });
    },
    [save],
  );

  const handleMemorized = useCallback(
    (surah: number, memorized: boolean) => {
      save(surah, { memorized });
    },
    [save],
  );

  const handleDraft = useCallback((surah: number, value: string) => {
    setDrafts((prev) => ({ ...prev, [surah]: value }));
  }, []);

  const handleAyahCommit = useCallback(
    (surah: number, maxAyah: number) => {
      const raw = draftsRef.current[surah];
      if (raw === undefined) return;

      setDrafts((prev) => {
        const next = { ...prev };
        delete next[surah];
        return next;
      });

      const parsed = raw.trim() === "" ? 0 : Number(raw);
      if (!Number.isFinite(parsed)) return;
      const ayah = Math.min(Math.max(Math.round(parsed), 0), maxAyah);
      const current = rowsRef.current.find((row) => row.surah === surah);
      if (!current || ayah === (current.lastAyah ?? 0)) return;
      save(surah, { lastAyah: ayah });
    },
    [save],
  );

  const handleClear = useCallback(
    async (surah: number) => {
      const meta = SURAHS[surah - 1];
      if (!window.confirm(t.quran.clearConfirm(meta.name))) return;

      try {
        const res = await fetch("/api/quran", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ surah }),
        });
        if (!res.ok) throw new Error("Request failed");

        setRows((prev) => prev.map((row) => (row.surah === surah ? emptyRow(surah) : row)));
        setSaved((prev) => {
          const next = new Set(prev);
          next.delete(surah);
          return next;
        });
        toast.success(t.quran.toast.cleared);
      } catch {
        toast.error(t.quran.toast.clearFail, { description: t.quran.toast.saveFailHint });
      }
    },
    [t],
  );

  const jumpTo = useCallback((surah: number, focusAyah: boolean) => {
    setSearch("");
    setFilter("ALL");
    setHighlighted(surah);
    if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setHighlighted(null), 2600);

    window.setTimeout(() => {
      const element = document.getElementById(`surah-${surah}`);
      if (!element) return;
      // The app shell scrolls the window, so compute the offset directly instead
      // of relying on scrollIntoView (the body is also a scroll container).
      const top = element.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top) });
      if (focusAyah) {
        element.querySelector<HTMLInputElement>('input[type="number"]')?.focus({ preventScroll: true });
      }
    }, 80);
  }, []);

  const resume = useMemo(() => {
    const inProgress = rows.filter((row) => row.status === "IN_PROGRESS");
    if (inProgress.length === 0) return null;
    return inProgress.reduce((latest, row) =>
      (row.updatedAt ?? "") > (latest.updatedAt ?? "") ? row : latest,
    );
  }, [rows]);

  const nextUnread = useMemo(
    () => rows.find((row) => row.status === "NOT_STARTED") ?? null,
    [rows],
  );

  const summary = useMemo(() => {
    let ayahsDone = 0;
    let completed = 0;
    let memorized = 0;

    for (const row of rows) {
      const meta = SURAHS[row.surah - 1];
      if (!meta) continue;
      if (row.status === "COMPLETED") {
        ayahsDone += meta.ayahs;
        completed += 1;
      } else if (row.status === "IN_PROGRESS" && row.lastAyah) {
        ayahsDone += Math.min(row.lastAyah, meta.ayahs);
      }
      if (row.memorized) memorized += 1;
    }

    const rawPercent = (ayahsDone / TOTAL_AYAHS) * 100;
    return {
      ayahsDone,
      completed,
      memorized,
      percent: ayahsDone > 0 ? Number(rawPercent.toFixed(1)) : 0,
    };
  }, [rows]);

  const deferredSearch = useDeferredValue(search);

  const visible = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();

    return rows.filter((row) => {
      const meta = SURAHS[row.surah - 1];
      if (query && !`${meta.number} ${meta.name} ${meta.arabic}`.toLowerCase().includes(query)) {
        return false;
      }
      if (filter === "ALL") return true;
      if (filter === "MEMORIZED") return row.memorized;
      return row.status === filter;
    });
  }, [rows, deferredSearch, filter]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 rounded-xl border border-border bg-surface-muted/50 p-4 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">
          {t.quran.overall}
        </p>
        <div className="mt-1 flex items-baseline gap-3">
          <p className="text-3xl font-semibold text-foreground">{summary.percent}%</p>
          <p className="text-sm text-foreground/60">{t.quran.ayahsDone(summary.ayahsDone, TOTAL_AYAHS)}</p>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round((summary.ayahsDone / TOTAL_AYAHS) * 100)}
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border/60"
        >
          <div
            className="h-full rounded-full bg-primary-500 transition-[width] duration-300"
            style={{ width: `${summary.percent}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-foreground/55">
          {t.quran.surahsDone(summary.completed, SURAHS.length)}
          <span className="mx-1.5 text-foreground/25">·</span>
          {t.quran.memorizedCount(summary.memorized)}
        </p>
      </div>

      {!loading && !loadError && (resume || nextUnread) && (
        <div className="mb-4 space-y-3 rounded-xl border border-border bg-surface p-3.5 sm:p-4">
          {resume && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">
                  {t.quran.resume.title}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-foreground">
                  {resume.lastAyah
                    ? t.quran.resume.at(
                        SURAHS[resume.surah - 1].name,
                        resume.lastAyah,
                        SURAHS[resume.surah - 1].ayahs,
                      )
                    : t.quran.resume.noAyah(SURAHS[resume.surah - 1].name)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpTo(resume.surah, true)}
                className="shrink-0 rounded-lg bg-primary-500 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-600"
              >
                {t.quran.resume.continue}
              </button>
            </div>
          )}

          {nextUnread && (
            <div
              className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${
                resume ? "border-t border-border/60 pt-3" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">
                  {t.quran.resume.nextUnread}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-foreground">
                  {SURAHS[nextUnread.surah - 1].name}
                  <span className="ms-1.5 text-xs font-normal text-foreground/45">
                    {t.quran.ayahs(SURAHS[nextUnread.surah - 1].ayahs)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpTo(nextUnread.surah, false)}
                className="shrink-0 rounded-lg border border-primary-300 bg-primary-50 px-3.5 py-2 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-100"
              >
                {t.quran.resume.go}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t.quran.searchPlaceholder}
          aria-label={t.quran.searchPlaceholder}
          className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as Filter)}
          aria-label={t.quran.filterLabel}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        >
          <option value="ALL">{t.quran.filters.all}</option>
          <option value="IN_PROGRESS">{t.quran.filters.inProgress}</option>
          <option value="COMPLETED">{t.quran.filters.completed}</option>
          <option value="NOT_STARTED">{t.quran.filters.notStarted}</option>
          <option value="MEMORIZED">{t.quran.filters.memorized}</option>
        </select>
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-foreground/60">{t.quran.loading}</p>
      ) : loadError ? (
        <div className="rounded-xl border border-border bg-surface p-6 text-center">
          <p className="text-sm font-medium text-foreground">{t.quran.toast.loadFail}</p>
          <p className="mt-1 text-xs text-foreground/55">{t.quran.toast.loadFailHint}</p>
          <button
            type="button"
            onClick={() => setReloadToken((value) => value + 1)}
            className="mt-4 rounded-lg bg-primary-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-600"
          >
            {t.quran.retry}
          </button>
        </div>
      ) : visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-foreground/60">{t.quran.noResults}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visible.map((row) => (
            <SurahRow
              key={row.surah}
              meta={SURAHS[row.surah - 1]}
              row={row}
              pending={saving.has(row.surah)}
              hasRecord={saved.has(row.surah)}
              highlighted={highlighted === row.surah}
              draft={drafts[row.surah]}
              onStatus={handleStatus}
              onMemorized={handleMemorized}
              onDraft={handleDraft}
              onAyahCommit={handleAyahCommit}
              onClear={handleClear}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
