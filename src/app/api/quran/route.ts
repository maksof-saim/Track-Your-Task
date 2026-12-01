import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { quranProgressSchema, quranDeleteSchema } from "@/lib/validation";
import { SURAHS, TOTAL_AYAHS } from "@/lib/quranMeta";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const records = await prisma.quranProgress.findMany({
    where: { userId: session.user.id },
    orderBy: { surah: "asc" },
  });

  let ayahsDone = 0;
  let completedSurahs = 0;
  let memorizedSurahs = 0;

  for (const record of records) {
    const meta = SURAHS[record.surah - 1];
    if (!meta) continue;
    if (record.status === "COMPLETED") {
      ayahsDone += meta.ayahs;
      completedSurahs += 1;
    } else if (record.status === "IN_PROGRESS" && record.lastAyah) {
      ayahsDone += Math.min(record.lastAyah, meta.ayahs);
    }
    if (record.memorized) memorizedSurahs += 1;
  }

  return NextResponse.json({
    items: records.map((record) => ({
      surah: record.surah,
      status: record.status,
      lastAyah: record.lastAyah,
      memorized: record.memorized,
      updatedAt: record.updatedAt.toISOString(),
    })),
    summary: {
      completedSurahs,
      memorizedSurahs,
      ayahsDone,
      totalAyahs: TOTAL_AYAHS,
      percent: Math.round((ayahsDone / TOTAL_AYAHS) * 100),
    },
  });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = quranProgressSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const { surah, status, lastAyah, memorized } = parsed.data;
  const meta = SURAHS[surah - 1];

  if (lastAyah != null && lastAyah > meta.ayahs) {
    return NextResponse.json(
      { error: `Surah ${surah} has ${meta.ayahs} ayahs` },
      { status: 400 },
    );
  }

  const update: { status?: typeof status; lastAyah?: number | null; memorized?: boolean } = {};
  if (status) update.status = status;
  if (memorized !== undefined) update.memorized = memorized;
  if (lastAyah !== undefined) {
    // A surah that is not started has no reading position to remember.
    update.lastAyah = status === "NOT_STARTED" ? null : lastAyah;
  } else if (status === "NOT_STARTED") {
    update.lastAyah = null;
  }

  const record = await prisma.quranProgress.upsert({
    where: { userId_surah: { userId: session.user.id, surah } },
    update,
    create: {
      userId: session.user.id,
      surah,
      status: status ?? "NOT_STARTED",
      lastAyah: status === "NOT_STARTED" ? null : (lastAyah ?? null),
      memorized: memorized ?? false,
    },
  });

  return NextResponse.json({
    ok: true,
    item: {
      surah: record.surah,
      status: record.status,
      lastAyah: record.lastAyah,
      memorized: record.memorized,
    },
  });
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = quranDeleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const result = await prisma.quranProgress.deleteMany({
    where: { userId: session.user.id, surah: parsed.data.surah },
  });

  return NextResponse.json({ ok: true, deleted: result.count });
}
