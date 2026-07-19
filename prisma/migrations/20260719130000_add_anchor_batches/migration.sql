-- Merkle anchor batches for decision records
CREATE TABLE "AnchorBatch" (
    "id" TEXT NOT NULL,
    "merkleRoot" TEXT NOT NULL,
    "itemCount" INTEGER NOT NULL,
    "provider" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "otsProofBase64" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "anchoredAt" TIMESTAMP(3),

    CONSTRAINT "AnchorBatch_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "AnchorBatch_merkleRoot_key" ON "AnchorBatch"("merkleRoot");

ALTER TABLE "CaseDecision" ADD COLUMN "decisionHash" TEXT;
ALTER TABLE "CaseDecision" ADD COLUMN "anchorBatchId" TEXT;
ALTER TABLE "CaseDecision" ADD COLUMN "merkleProofJson" TEXT;

CREATE UNIQUE INDEX "CaseDecision_decisionHash_key" ON "CaseDecision"("decisionHash");

ALTER TABLE "CaseDecision" ADD CONSTRAINT "CaseDecision_anchorBatchId_fkey"
    FOREIGN KEY ("anchorBatchId") REFERENCES "AnchorBatch"("id") ON DELETE SET NULL ON UPDATE CASCADE;
