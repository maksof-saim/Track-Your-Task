"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n/client";
import { SURAHS, TOTAL_AYAHS } from "@/lib/quranMeta";

type Status = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

type Row = {
  surah: number;
  status: Status;
  lastAyah: number | null;
  memorized: boolean;
};

type Filter = "ALL" | Status | "MEMORIZED";

const emptyRow = (surah: number): Row => ({
  surah,
  status: "NOT_STARTED",
  lastAyah: null,
  memorized: false,
});

export default function QuranTracker() {
  const { t } = useI18n();
  const [rows, setRows] = useState<Row[]>([]);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [saving, setSaving] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  useEffect(() => {
    let cancelled = false;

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
      })
      .catch(() => {
        if (cancelled) return;
        toast.error(t.quran.toast.loadFail, { description: t.quran.toast.loadFailHint });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // The dictionary is stable for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save(row: Row, patch: Partial<Pick<Row, "status" | "lastAyah" | "memorized">>) {
    const next = { ...row, ...patch };
    setRows((prev) => prev.map((entry) => (entry.surah === row.surah ? next : entry)));
    setSaving((prev) => new Set(prev).add(row.surah));

    try {
      const res = await fetch("/api/quran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ surah: row.surah, ...patch }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSaved((prev) => new Set(prev).add(row.surah));
    } catch {
      setRows((prev) => prev.map((entry) => (entry.surah === row.surah ? row : entry)));
      toast.error(t.quran.toast.saveFail, { description: t.quran.toast.saveFailHint });
    } finally {
      setSaving((prev) => {
        const nextSet = new Set(prev);
        nextSet.delete(row.surah);
        return nextSet;
      });
    }
  }

  function changeStatus(row: Row, status: Status) {
    save(row, status === "NOT_STARTED" ? { status, lastAyah: null } : { status });
  }

  function commitAyah(row: Row, maxAyah: number) {
    const raw = drafts[row.surah];
    if (raw === undefined) return;

    setDrafts((prev) => {
      const next = { ...prev };
      delete next[row.surah];
      return next;
    });

    const parsed = raw.trim() === "" ? 0 : Number(raw);
    if (!Number.isFinite(parsed)) return;
    const ayah = Math.min(Math.max(Math.round(parsed), 0), maxAyah);
    if (ayah === (row.lastAyah ?? 0)) return;
    save(row, { lastAyah: ayah });
  }

  async function clearSurah(row: Row) {
    if (!window.confirm(t.quran.clearConfirm(SURAHS[row.surah - 1].name))) return;

    try {
      const res = await fetch("/api/quran", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ surah: row.surah }),
      });
      if (!res.ok) throw new Error("Request failed");

      setRows((prev) => prev.map((entry) => (entry.surah === row.surah ? emptyRow(row.surah) : entry)));
      setSaved((prev) => {
        const next = new Set(prev);
        next.delete(row.surah);
        return next;
      });
      toast.success(t.quran.toast.cleared);
    } catch {
      toast.error(t.quran.toast.clearFail, { description: t.quran.toast.saveFailHint });
    }
  }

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

    return {
      ayahsDone,
      completed,
      memorized,
      percent: Math.round((ayahsDone / TOTAL_AYAHS) * 100),
    };
  }, [rows]);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rows.filter((row) => {
      const meta = SURAHS[row.surah - 1];
      if (query && !`${meta.number} ${meta.name} ${meta.arabic}`.toLowerCase().includes(query)) {
        return false;
      }
      if (filter === "ALL") return true;
      if (filter === "MEMORIZED") return row.memorized;
      return row.status === filter;
    });
  }, [rows, search, filter]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 rounded-xl border border-border bg-surface-muted/50 p-4 sm:p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">
              {t.quran.overall}
            </p>
            <p className="mt-1 text-3xl font-semibold text-foreground">{summary.percent}%</p>
            <p className="text-sm text-foreground/60">
              {t.quran.ayahsDone(summary.ayahsDone, TOTAL_AYAHS)}
            </p>
          </div>
          <div className="text-end text-xs text-foreground/60">
            <p>{t.quran.surahsDone(summary.completed, SURAHS.length)}</p>
            <p className="mt-1">{t.quran.memorizedCount(summary.memorized)}</p>
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={summary.percent}
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-border/60"
        >
          <div
            className="h-full rounded-full bg-primary-500 transition-[width] duration-300"
            style={{ width: `${summary.percent}%` }}
          />
        </div>
      </div>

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
      ) : visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-foreground/60">{t.quran.noResults}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visible.map((row) => {
            const meta = SURAHS[row.surah - 1];
            const pending = saving.has(row.surah);

            return (
              <li
                key={row.surah}
                className={`rounded-xl border border-border bg-surface p-3 transition-opacity sm:p-4 ${
                  pending ? "opacity-60" : ""
                } ${row.status === "COMPLETED" ? "border-primary-300/70" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-sm font-semibold text-primary-600">
                    {meta.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{meta.name}</p>
                    <p className="text-xs text-foreground/50">{t.quran.ayahs(meta.ayahs)}</p>
                  </div>
                  <span dir="rtl" lang="ar" className="ms-auto text-lg text-foreground/80">
                    {meta.arabic}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-3">
                  <select
                    value={row.status}
                    onChange={(event) => changeStatus(row, event.target.value as Status)}
                    aria-label={meta.name}
                    disabled={pending}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                  >
                    <option value="NOT_STARTED">{t.quran.statuses.NOT_STARTED}</option>
                    <option value="IN_PROGRESS">{t.quran.statuses.IN_PROGRESS}</option>
                    <option value="COMPLETED">{t.quran.statuses.COMPLETED}</option>
                  </select>

                  {row.status === "IN_PROGRESS" && (
                    <label className="flex items-center gap-2 text-xs text-foreground/60">
                      {t.quran.lastAyah}
                      <input
                        type="number"
                        min={0}
                        max={meta.ayahs}
                        inputMode="numeric"
                        value={drafts[row.surah] ?? String(row.lastAyah ?? "")}
                        onChange={(event) =>
                          setDrafts((prev) => ({ ...prev, [row.surah]: event.target.value }))
                        }
                        onBlur={() => commitAyah(row, meta.ayahs)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") event.currentTarget.blur();
                        }}
                        placeholder={t.quran.lastAyahPlaceholder}
                        aria-label={`${meta.name} — ${t.quran.lastAyah}`}
                        className="w-20 rounded-lg border border-border bg-surface px-2 py-1 text-sm text-foreground outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                      />
                      <span className="text-foreground/40">/ {meta.ayahs}</span>
                    </label>
                  )}

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-foreground/70">
                    <input
                      type="checkbox"
                      checked={row.memorized}
                      disabled={pending}
                      onChange={(event) => save(row, { memorized: event.target.checked })}
                      className="h-4 w-4 rounded border-border text-primary-500 focus:ring-primary-300"
                    />
                    {t.quran.memorized}
                  </label>

                  {saved.has(row.surah) && (
                    <button
                      type="button"
                      onClick={() => clearSurah(row)}
                      className="ms-auto text-xs font-medium text-foreground/40 hover:text-status-qaza hover:underline"
                    >
                      {t.quran.clear}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
