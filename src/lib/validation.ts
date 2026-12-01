import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name must be less than 60 characters"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(32, "Invalid reset token"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const PRAYER_NAMES = ["FAJR", "DHUHR", "ASR", "MAGHRIB", "ISHA", "SALAT_TAWBAH"] as const;
export const PRAYER_STATUSES = ["JAMAAT", "INFRADI", "QAZA"] as const;

export const prayerLogSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Use YYYY-MM-DD"),
  entries: z
    .array(
      z.object({
        prayer: z.enum(PRAYER_NAMES),
        status: z.enum(PRAYER_STATUSES),
      }),
    )
    .min(1, "At least one prayer entry is required"),
}).superRefine((data, ctx) => {
  data.entries.forEach((entry, index) => {
    if (entry.prayer === "SALAT_TAWBAH" && entry.status !== "INFRADI") {
      ctx.addIssue({
        code: "custom",
        path: ["entries", index, "status"],
        message: "Salat ul Tawbah can only be marked as Infradi",
      });
    }
  });
});

export const zikrLogSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Use YYYY-MM-DD"),
  name: z.string().trim().min(1, "Zikr name is required").max(80, "Zikr name must be less than 80 characters"),
  mode: z.enum(["COUNT", "KASRAT"]),
  count: z.number().int().min(0, "Count must be a positive number").max(1000000, "Count must be less than 1,000,000"),
});

export const CHECKLIST_SECTIONS = ["TILAWAT", "HIFAZAT"] as const;

export const checklistLogSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Use YYYY-MM-DD"),
  section: z.enum(CHECKLIST_SECTIONS),
  items: z
    .array(
      z.object({
        item: z.string().trim().min(1, "Item name is required").max(60, "Item name must be less than 60 characters"),
        done: z.boolean(),
      }),
    )
    .min(1, "At least one checklist item is required"),
});

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Use YYYY-MM-DD")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Invalid date");

export const customPrayerLogSchema = z.object({
  date: isoDateSchema,
  customEntries: z
    .array(
      z.object({
        customPrayerId: z.string().trim().min(1).max(100),
        status: z.enum(["JAMAAT", "INFRADI", "QAZA", "DONE"]),
      }),
    )
    .min(1, "At least one prayer entry is required")
    .max(50),
});

export const customZikrLogSchema = z.object({
  date: isoDateSchema,
  customZikrId: z.string().trim().min(1).max(100),
  mode: z.enum(["COUNT", "KASRAT"]),
  count: z.number().int().min(0).max(1000000).nullish(),
});

export const bulkZikrLogSchema = z.object({
  date: isoDateSchema,
  entries: z
    .array(
      z.object({
        name: z.string().trim().min(1, "Zikr name is required").max(80),
        mode: z.enum(["COUNT", "KASRAT"]),
        count: z.number().int().min(0).max(1000000).nullish(),
      }),
    )
    .min(1)
    .max(50),
});

export const customChecklistLogSchema = z.object({
  date: isoDateSchema,
  section: z.enum(CHECKLIST_SECTIONS),
  customItems: z
    .array(
      z.object({
        customId: z.string().trim().min(1).max(100),
        done: z.boolean(),
      }),
    )
    .min(1, "At least one item is required")
    .max(50),
});

export const prayerDeleteSchema = z
  .object({
    date: isoDateSchema,
    prayer: z.enum(PRAYER_NAMES).optional(),
    customPrayerId: z.string().trim().min(1).max(100).optional(),
  })
  .refine((data) => Boolean(data.prayer) !== Boolean(data.customPrayerId), {
    message: "Provide either prayer or customPrayerId",
  });

export const zikrDeleteSchema = z
  .object({
    date: isoDateSchema,
    name: z.string().trim().min(1).max(80).optional(),
    customZikrId: z.string().trim().min(1).max(100).optional(),
  })
  .refine((data) => Boolean(data.name) !== Boolean(data.customZikrId), {
    message: "Provide either name or customZikrId",
  });

export const checklistDeleteSchema = z
  .object({
    date: isoDateSchema,
    section: z.enum(CHECKLIST_SECTIONS),
    item: z.string().trim().min(1).max(60).optional(),
    customId: z.string().trim().min(1).max(100).optional(),
    clearAll: z.literal(true).optional(),
  })
  .refine(
    (data) => [data.item, data.customId, data.clearAll].filter(Boolean).length === 1,
    { message: "Provide exactly one of item, customId or clearAll" },
  );

export const QURAN_STATUSES = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED"] as const;

export const quranProgressSchema = z
  .object({
    surah: z.number().int().min(1, "Invalid surah").max(114, "Invalid surah"),
    status: z.enum(QURAN_STATUSES).optional(),
    lastAyah: z.number().int().min(0).max(286).nullish(),
    memorized: z.boolean().optional(),
  })
  .refine(
    (data) => data.status !== undefined || data.lastAyah !== undefined || data.memorized !== undefined,
    { message: "Nothing to update" },
  );

export const quranDeleteSchema = z.object({
  surah: z.number().int().min(1, "Invalid surah").max(114, "Invalid surah"),
});
