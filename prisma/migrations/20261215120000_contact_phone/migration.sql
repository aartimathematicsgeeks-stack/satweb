-- Mobile numbers (E.164): required on the free assessment form, optional at parent sign-up.
ALTER TABLE "leads" ADD COLUMN "phone" TEXT;
ALTER TABLE "users" ADD COLUMN "phone" TEXT;
