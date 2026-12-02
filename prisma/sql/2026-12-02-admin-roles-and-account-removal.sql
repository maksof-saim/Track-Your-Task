-- Admin roles + removal of unwanted accounts (run once).
-- Admin allow-list: thorneblade692@gmail.com, waleedhannan1234@gmail.com

BEGIN;

-- 1) Promote the two allowed administrators.
UPDATE "User"
SET role = 'ADMIN'::"Role",
    "sessionVersion" = "sessionVersion" + 1
WHERE lower(email) IN ('thorneblade692@gmail.com', 'waleedhannan1234@gmail.com');

-- 2) Everyone else who somehow still has ADMIN goes back to USER.
UPDATE "User"
SET role = 'USER'::"Role",
    "sessionVersion" = "sessionVersion" + 1
WHERE role = 'ADMIN'::"Role"
  AND lower(email) NOT IN ('thorneblade692@gmail.com', 'waleedhannan1234@gmail.com');

-- 3) Delete the unwanted accounts. Every related row (PrayerLog, ZikrLog,
--    ChecklistLog, PasswordResetToken, Account, CustomPrayer/CustomZikr/
--    CustomTilawat/CustomHifazat, AttendanceLog, QuranProgress) is removed by the
--    ON DELETE CASCADE foreign keys.
DELETE FROM "User"
WHERE lower(email) IN (
  'umer.waseem15483@gmail.com',
  'solarspk9@gmail.com',
  'elsiehandie@gmail.com',
  'remiarts6@gmail.com'
);

COMMIT;

-- 4) Verify afterwards.
SELECT id, name, email, role FROM "User" ORDER BY role DESC, email;
