# Proofnest

## Vision

Proofnest is a trust infrastructure for verifying real-world claims
using evidence.

Unlike traditional trust platforms that verify identities or businesses,
Proofnest verifies **claims** backed by **evidence** and produces a
time-limited, scope-limited public verification.

The first commercial use case is marketplace seller verification
(e.g. Etsy), but the core platform is intentionally
marketplace-agnostic.

------------------------------------------------------------------------

# Core Principle

    Claim
        +
    Evidence
        ↓
    Independent Verification
        ↓
    Public Proof

Proofnest never certifies a person forever.

It certifies that **a specific claim was independently reviewed using a
specific evidence package at a specific point in time**.

------------------------------------------------------------------------

# Long-term Vision

Proofnest evolves from a manual verification service into a
decentralized evidence verification protocol.

Possible domains include:

-   Marketplace authenticity
-   Proof of manufacturing
-   Proof of ownership
-   Proof of process
-   Proof of presence
-   Proof of liveness
-   Insurance evidence
-   Luxury goods
-   Scientific and industrial verification
-   Supply chain validation

Marketplace verification is only the first vertical.

------------------------------------------------------------------------

# Design Principles

-   Platform-agnostic backend
-   Claim-centric architecture
-   Evidence-first workflow
-   Explicit verification scope
-   Time-limited validity
-   Cryptographic integrity
-   Human review before automation

------------------------------------------------------------------------

# Core Domain Model

## Subject

Entity about which a claim is made.

Types: - Person - Account - Object - Process

## Resource

Specific external object related to the claim.

Examples: - Marketplace listing - Product page - Social post - Website
page - Order

## ExternalReference

Links Subjects or Resources to external platforms.

Backend treats providers as opaque strings.

## ResourceSnapshot

Immutable snapshot of a resource at verification time.

Contains: - metadata - media hashes - content hash - capture timestamp

## ClaimType

Examples:

-   account.process_authenticity
-   resource.identity_match
-   resource.process_authenticity
-   proof.of.presence

## Claim

Formal statement being verified.

## EvidencePack

Immutable collection of uploaded evidence.

Supports:

-   Images
-   Videos
-   Audio
-   PDF
-   ZIP
-   Text

Each pack has:

-   Manifest
-   Individual file hashes
-   Global pack hash

------------------------------------------------------------------------

# Verification Flow

1.  Create Subject
2.  Create Resource (optional)
3.  Select Claim Type
4.  Upload Evidence
5.  Generate EvidencePack
6.  Fund Solana escrow
7.  Manual review
8.  Publish decision
9.  Release escrow
10. Generate public verification page and QR code

------------------------------------------------------------------------

# Marketplace Protection

The system avoids fake seller verification by verifying **resources**,
not only accounts.

Each verification is bound to:

-   Resource
-   Snapshot
-   Claim
-   Validity period

A seller cannot replace products later while keeping the same
verification.

Public verification always displays:

-   Scope
-   Resource
-   Verification date
-   Expiration date

------------------------------------------------------------------------

# Reviewer Model

## MVP

Single Super Admin performs all reviews.

## Growth

Three independent reviewers.

Future:

-   Reputation
-   Calibration
-   Weighted consensus

------------------------------------------------------------------------

# Calibration System

Customers may opt in to allow completed cases to become calibration
cases.

Benefits:

-   Fixed discount
-   Better reviewer training
-   Growing benchmark dataset

Calibration never affects the customer's verdict.

------------------------------------------------------------------------

# Payments

Network: - Solana

Currency: - USDC

Escrow guarantees:

-   Funds cannot disappear.

Escrow does NOT guarantee correctness of the review.

------------------------------------------------------------------------

# Public Verification

Each successful verification generates:

-   Permanent public page
-   QR code
-   Decision hash
-   Evidence hash
-   Validity period

The QR always resolves to the public verification page.

------------------------------------------------------------------------

# Frontend

## Public

-   Landing
-   Pricing
-   Verification Page

## Customer Portal

-   Dashboard
-   New Verification Wizard
-   Payment
-   Status
-   QR download

## Admin Portal

-   Queue
-   Case Viewer
-   Evidence Viewer
-   Checklist
-   Decision

------------------------------------------------------------------------

# Future Protocol

Long term Proofnest becomes an open verification protocol.

External applications may submit claims and evidence through an API
while independent reviewers verify them.

Marketplace verification becomes only one application built on top of
the protocol.

------------------------------------------------------------------------

# One-line Positioning

**Proofnest is an evidence verification infrastructure that turns trust
into independently verifiable proof instead of reputation.**
