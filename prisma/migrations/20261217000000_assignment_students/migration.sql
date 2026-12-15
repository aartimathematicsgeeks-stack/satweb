-- CreateTable
CREATE TABLE "assignment_students" (
    "assignment_id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "assignment_students_pkey" PRIMARY KEY ("assignment_id","student_id")
);

-- CreateIndex
CREATE INDEX "assignment_students_student_id_idx" ON "assignment_students"("student_id");

-- AddForeignKey
ALTER TABLE "assignment_students" ADD CONSTRAINT "assignment_students_assignment_id_fkey" FOREIGN KEY ("assignment_id") REFERENCES "assignments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_students" ADD CONSTRAINT "assignment_students_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Assignments set before students could be chosen keep their audience: the class's students who
-- joined before it closed.
INSERT INTO "assignment_students" ("assignment_id", "student_id")
SELECT a."id", s."id"
FROM "assignments" a
JOIN "student_profiles" s ON s."grade_id" = a."grade_id" AND s."created_at" < a."ends_at"
WHERE s."deleted_at" IS NULL
ON CONFLICT DO NOTHING;

ALTER TABLE "assignment_students" ENABLE ROW LEVEL SECURITY;
DO $$
DECLARE role_name text;
BEGIN
  FOREACH role_name IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = role_name) THEN
      EXECUTE format('REVOKE ALL ON TABLE public.assignment_students FROM %I', role_name);
    END IF;
  END LOOP;
END $$;
