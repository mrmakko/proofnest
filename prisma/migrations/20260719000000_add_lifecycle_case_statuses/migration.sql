-- Add decision lifecycle statuses to CaseStatus
ALTER TYPE "CaseStatus" ADD VALUE 'revoked' BEFORE 'cancelled';
ALTER TYPE "CaseStatus" ADD VALUE 'superseded' BEFORE 'cancelled';
ALTER TYPE "CaseStatus" ADD VALUE 'disputed' BEFORE 'cancelled';
