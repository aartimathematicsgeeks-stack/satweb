-- CreateEnum
CREATE TYPE "MistakeType" AS ENUM ('CONCEPT', 'METHOD', 'CALCULATION', 'MISREAD', 'TRAP', 'RUSHED', 'TIME_PRESSURE', 'GUESS', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "MistakeStatus" AS ENUM ('OPEN', 'FIXED');

-- CreateEnum
CREATE TYPE "MistakeSource" AS ENUM ('PRACTICE', 'EXAM');

-- AlterEnum
ALTER TYPE "PracticeMode" ADD VALUE 'REVIEW';

-- AlterTable
ALTER TABLE "practice_session_questions" ADD COLUMN     "mistake_id" UUID;

-- AlterTable
ALTER TABLE "question_versions" ADD COLUMN     "traps" JSONB;

-- CreateTable
CREATE TABLE "mistakes" (
    "id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "question_id" UUID NOT NULL,
    "question_version_id" UUID NOT NULL,
    "topic_id" UUID NOT NULL,
    "source" "MistakeSource" NOT NULL,
    "source_id" UUID,
    "response" JSONB,
    "diagnosis" "MistakeType" NOT NULL,
    "self_report" "MistakeType",
    "pace" "MistakeType",
    "time_taken_ms" INTEGER,
    "miss_count" INTEGER NOT NULL DEFAULT 1,
    "status" "MistakeStatus" NOT NULL DEFAULT 'OPEN',
    "review_step" INTEGER NOT NULL DEFAULT 0,
    "next_review_at" TIMESTAMP(3) NOT NULL,
    "last_missed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_reviewed_at" TIMESTAMP(3),
    "fixed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mistakes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "mistakes_student_id_status_next_review_at_idx" ON "mistakes"("student_id", "status", "next_review_at");

-- CreateIndex
CREATE INDEX "mistakes_student_id_last_missed_at_idx" ON "mistakes"("student_id", "last_missed_at");

-- CreateIndex
CREATE UNIQUE INDEX "mistakes_student_id_question_id_key" ON "mistakes"("student_id", "question_id");

-- AddForeignKey
ALTER TABLE "mistakes" ADD CONSTRAINT "mistakes_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mistakes" ADD CONSTRAINT "mistakes_question_version_id_fkey" FOREIGN KEY ("question_version_id") REFERENCES "question_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Data API lockdown (see the init migration): RLS on, no policies, no grants for anon/authenticated.
ALTER TABLE "mistakes" ENABLE ROW LEVEL SECURITY;
DO $$
DECLARE role_name text;
BEGIN
  FOREACH role_name IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = role_name) THEN
      EXECUTE format('REVOKE ALL ON TABLE public.mistakes FROM %I', role_name);
    END IF;
  END LOOP;
END $$;
