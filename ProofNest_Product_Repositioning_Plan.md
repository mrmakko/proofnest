# ProofNest — Product Repositioning Plan

**Working document for the redevelopment of [proofnest.org](https://proofnest.org/)**  
**Version:** 0.3 — added pricing framework (§28), competitive landscape (§29), localization strategy (§30), migration policy (§31), payments sequencing and go-to-market order (§32)  
**Date:** 18 July 2026

---

## 1. Executive Summary

ProofNest should evolve from a narrow marketplace-verification service into a broader **evidence infrastructure platform**.

The core product should not be positioned as a “blockchain notary” that replaces lawyers, auditors, marketplaces, or public authorities. Instead, ProofNest should provide a neutral technical layer that helps organizations:

- collect evidence for a specific claim;
- identify who submitted and reviewed it;
- preserve the exact evidence package used for a decision;
- create tamper-evident timestamps and audit trails;
- publish a limited, independently verifiable result;
- revoke, supersede, or amend a decision without erasing history;
- export a portable evidence package for auditors, courts, partners, or regulators.

The recommended positioning is:

> **ProofNest is trust infrastructure for verifying real-world claims and preserving independently checkable evidence.**

The initial commercial wedge should remain close to ProofNest’s current capabilities: verification of sellers, listings, ownership, manufacturing processes, and other marketplace claims. However, the underlying product architecture should be generalized from the start so that the same system can later support:

- crypto compliance evidence;
- proof of reserves and liabilities;
- corporate approvals and records;
- certificates and professional credentials;
- insurance claims;
- RWA and ownership verification;
- supply-chain evidence;
- legal and audit documentation.

The blockchain should remain mostly invisible. Its role is to anchor hashes, timestamps, decisions, and state transitions—not to store private documents or replace legal institutions.

---

## 2. Current ProofNest Direction

The current ProofNest website presents the product as an independent evidence-based verification service for claims related to:

- online accounts;
- listings and resources;
- ownership;
- manufacturing and business processes;
- marketplace sellers;
- luxury goods, art, collectibles, and handmade products;
- future insurance and supply-chain use cases.

The current flow is approximately:

1. The applicant submits URLs, screenshots, files, and other evidence.
2. The applicant funds a smart-contract escrow.
3. A reviewer assesses the evidence.
4. ProofNest publishes a permanent verification page and QR code.
5. Funds are released after a decision.

This is a strong starting point. The main problem is not the core concept, but the current framing.

### Current framing risks

The product can be misunderstood as:

- a generic badge provider;
- a centralized manual review service with crypto payments;
- an Etsy seller-verification tool;
- a blockchain project searching for a problem;
- a service that claims to prove objective truth rather than issue a scoped decision based on submitted evidence.

### Repositioning objective

ProofNest should clearly distinguish four things:

1. **Claim** — what the applicant wants to prove.
2. **Evidence** — the material supplied in support of the claim.
3. **Review decision** — what a named reviewer or review policy concluded.
4. **Proof of process** — cryptographic evidence showing what was reviewed, by whom, under which rules, and when.

ProofNest does not need to claim that it determines universal truth. It needs to prove that a specific claim was assessed under a defined procedure using a fixed evidence package.

---

## 3. Product Thesis

### 3.1 The actual problem

Organizations make decisions based on evidence every day:

- a marketplace decides whether a seller manufactures its own goods;
- an auditor verifies a reserve report;
- an insurer reviews photographs and documents;
- a company approves a board resolution;
- a training provider issues a certificate;
- a tokenization platform verifies ownership of an underlying asset;
- a compliance team approves a customer or transaction.

The evidence is often scattered across:

- email;
- cloud drives;
- screenshots;
- spreadsheets;
- messaging apps;
- internal databases;
- manually edited PDF reports.

Later, it can be difficult to prove:

- which version was reviewed;
- whether files were modified;
- who approved the decision;
- which policy was applied;
- whether the decision was still valid;
- whether the record was changed after a dispute arose.

ProofNest should solve this evidence-integrity problem.

### 3.2 Core promise

> ProofNest makes real-world verification processes portable, tamper-evident, reviewable, and independently checkable.

### 3.3 What ProofNest proves

ProofNest can credibly prove:

- a specific evidence package existed by a certain time;
- the evidence package has not changed;
- a given identity or organization signed a statement;
- a reviewer assessed a defined claim;
- a decision was issued under a particular policy;
- a verification was valid, expired, revoked, or superseded;
- the public result corresponds to the private evidence package;
- the process history was not silently rewritten.

### 3.4 What ProofNest does not prove by itself

ProofNest should explicitly avoid claiming that blockchain alone proves:

- that submitted information is objectively true;
- that a physical item is genuine without a trusted inspection;
- that a person acted voluntarily;
- that a legal right exists outside the relevant legal system;
- that a reviewer was honest;
- that a certificate has legal force in every jurisdiction.

The platform strengthens the process. It does not eliminate the need for qualified reviewers, auditors, inspectors, marketplaces, courts, or public authorities.

---

## 4. Recommended Positioning

### Primary category

**Evidence verification infrastructure**

Alternative descriptions:

- trust infrastructure for real-world claims;
- verifiable evidence workflow;
- tamper-evident verification platform;
- independent evidence and decision registry;
- proof infrastructure for organizations.

### Recommended homepage headline

> **Verify Evidence. Preserve Decisions. Build Trust.**

### Recommended subheadline

> ProofNest helps organizations collect evidence, review claims, and publish independently verifiable decisions without exposing private documents.

### Supporting message

> Every decision is tied to a fixed evidence package, named reviewers, a clear scope, and a tamper-evident audit trail.

### Positioning to avoid

Avoid leading with:

- decentralized notary;
- trustless truth;
- immutable truth;
- replace auditors;
- eliminate intermediaries;
- NFT certificates;
- blockchain verification for everything.

These claims are difficult to defend and create unnecessary regulatory and reputational risk.

---

## 5. Target Markets

## 5.1 Initial wedge: marketplace and seller verification

This remains the most practical starting point because ProofNest already supports this mental model.

### Example claims

- “This seller manufactures the listed product.”
- “This listing corresponds to the submitted physical item.”
- “This seller controls the referenced store and social accounts.”
- “This product was produced in the stated workshop.”
- “The applicant owns or controls the submitted design.”
- “The supplied production evidence matches the stated process.”

### Buyers

- specialist marketplaces;
- handmade and creator platforms;
- luxury and collectible marketplaces;
- marketplace agencies;
- brands operating verified seller programs;
- high-value sellers needing portable credibility.

### Value proposition

- reduce seller fraud;
- create a consistent evidence-review process;
- issue a public verification page;
- let verification expire or be revoked;
- avoid storing sensitive files publicly;
- provide a portable verification that is not limited to one marketplace.

---

## 5.2 Recommended second vertical: crypto and RWA evidence

This vertical fits the founder’s blockchain, trading, and investment experience and can become ProofNest’s strongest B2B entry point.

### Example claims

- “This reserve snapshot existed at the stated time.”
- “This auditor reviewed this exact evidence package.”
- “This token issuer controlled the referenced wallets.”
- “This RWA issuer submitted the stated ownership documents.”
- “This policy version was active when the customer was approved.”
- “This smart-contract deployment corresponds to the audited source.”
- “This investment committee approved the stated transaction.”
- “This OTC transaction followed the documented compliance workflow.”

### Buyers

- crypto funds;
- OTC desks;
- custodians;
- tokenization platforms;
- RWA issuers;
- stablecoin and payment companies;
- small exchanges;
- audit firms;
- compliance providers;
- treasury-management platforms.

### Value proposition

- tamper-evident audit trail;
- verifiable snapshots;
- independent evidence package;
- proof that reports were not altered after publication;
- easier reconciliation with auditors and counterparties;
- controlled public disclosure;
- API-first integration.

---

## 5.3 Later verticals

After the core platform and commercial model are proven, ProofNest can expand into:

- education and professional certificates;
- corporate resolutions and approvals;
- legal evidence packages;
- insurance claim evidence;
- supply-chain inspection records;
- manufacturing process verification;
- property and asset inspection;
- scientific and industrial verification;
- regulated licensing and compliance records.

These should remain vertical applications on top of the same claim-and-evidence protocol.

---

## 6. Core Product Model

ProofNest should remain claim-centric rather than document-centric.

### 6.1 Subject

The person, company, asset, seller, product, account, or process that a claim concerns.

Examples:

- an Etsy seller;
- a watch;
- a manufacturing workshop;
- a token issuer;
- a reserve report;
- a corporate entity.

### 6.2 Resource

A referenced external object.

Examples:

- marketplace listing;
- website;
- social account;
- wallet;
- smart contract;
- product page;
- corporate record;
- storage object.

### 6.3 Resource Snapshot

A time-specific capture of the external resource.

Recommended fields:

- canonical URL or external identifier;
- resource type;
- capture timestamp;
- metadata;
- media hashes;
- normalized text hash;
- screenshot hash;
- content hash;
- retrieval method;
- capture agent;
- optional archive reference.

### 6.4 Claim Type

A reusable definition of what is being verified.

Each claim type should define:

- claim statement;
- required evidence;
- acceptable evidence formats;
- reviewer instructions;
- decision options;
- validity period;
- conflict-of-interest rules;
- escalation policy;
- public disclosure rules.

### 6.5 Claim

A specific assertion made by an applicant.

Recommended states:

- draft;
- awaiting evidence;
- awaiting payment;
- submitted;
- under review;
- additional evidence requested;
- approved;
- rejected;
- inconclusive;
- expired;
- revoked;
- superseded;
- disputed.

### 6.6 Evidence Item

A single submitted item.

Supported formats:

- image;
- video;
- audio;
- PDF;
- text;
- archive;
- URL;
- structured JSON;
- wallet signature;
- third-party attestation.

Recommended metadata:

- submitter;
- upload timestamp;
- MIME type;
- file size;
- SHA-256 hash;
- capture method;
- source;
- privacy classification;
- access policy;
- optional geolocation or device attestation;
- relation to claim requirements.

### 6.7 Evidence Pack

An immutable manifest containing all evidence reviewed for one decision.

Recommended contents:

- manifest version;
- claim ID;
- evidence item hashes;
- resource snapshot hashes;
- applicant identity reference;
- policy version;
- reviewer instructions version;
- submission cutoff timestamp;
- global pack hash;
- Merkle root;
- encryption metadata;
- storage references.

New evidence after submission should create a new Evidence Pack version rather than modify the old one.

### 6.8 Review

A structured assessment by one reviewer.

Recommended fields:

- reviewer identity;
- reviewer role;
- review start and completion time;
- checklist results;
- evidence references;
- confidence score;
- reasoning summary;
- conflicts disclosed;
- signature;
- review hash.

### 6.9 Decision

The final result produced by a review policy.

Recommended outcomes:

- verified;
- rejected;
- inconclusive;
- more evidence required.

Recommended fields:

- scope;
- decision;
- decision timestamp;
- expiration;
- reviewers;
- policy version;
- Evidence Pack hash;
- public statement;
- limitations;
- decision signature;
- blockchain anchor;
- revocation status;
- superseding decision reference.

---

## 7. Verification Workflow

### Phase 1: Submission

1. Applicant creates a Subject and Resource.
2. Applicant selects a Claim Type.
3. ProofNest displays the exact claim wording and evidence requirements.
4. Applicant submits evidence.
5. ProofNest validates file integrity and creates hashes.
6. ProofNest creates Resource Snapshots where required.
7. Applicant reviews and locks the submission.
8. ProofNest generates Evidence Pack version 1.

### Phase 2: Funding

For paid independent reviews:

1. Applicant deposits USDC into Solana escrow.
2. Escrow references the claim ID and Evidence Pack hash.
3. Funds remain locked until a valid decision is published.
4. Refund and dispute rules are defined in advance.

Fiat payment can be added later. The core service should not require users to understand wallets or gas.

> **Amendment (v0.3):** for the marketplace wedge, fiat (card) payment should ship *first* and USDC escrow later — see Section 32. The escrow flow above remains the model for crypto-native customers.

### Phase 3: Review

MVP:

- one Super Admin performs the review.

Growth stage:

- three independent reviewers;
- majority or weighted consensus;
- conflict-of-interest declaration;
- random assignment;
- reviewer calibration;
- quality audits;
- escalation to senior reviewer.

### Phase 4: Decision

1. Reviewer submits a structured result.
2. ProofNest signs the decision.
3. The decision is bound to the Evidence Pack hash and policy version.
4. Payment is released according to escrow rules.
5. The public verification page is created.
6. The decision is included in the next blockchain anchor batch.

### Phase 5: Lifecycle

A verification can later be:

- expired automatically;
- revoked due to fraud or invalid source material;
- disputed;
- superseded by a new decision;
- updated using a new Evidence Pack;
- linked to a court, platform, or authority decision.

Historical decisions remain visible as part of the audit trail but should be clearly marked as no longer valid.

---

## 8. Public Verification Page

The public page is one of ProofNest’s most important products.

It should answer five questions immediately:

1. **What was verified?**
2. **Who or what does the verification concern?**
3. **Who performed the review?**
4. **When was it valid?**
5. **What are the limits of the decision?**

### Recommended public fields

- verification status;
- claim wording;
- subject;
- referenced resource;
- applicant organization;
- reviewer or review policy;
- verification date;
- expiration date;
- scope;
- limitations;
- evidence categories reviewed;
- Evidence Pack hash;
- decision hash;
- anchor network and timestamp;
- revocation or supersession status;
- QR code;
- downloadable proof bundle.

### Information that should remain private

- passports;
- personal addresses;
- confidential contracts;
- raw financial statements;
- internal reviewer notes;
- sensitive photographs;
- unredacted corporate documents;
- evidence from unrelated third parties.

### Independent verification

The page should allow a verifier to:

- upload a file and compare its hash;
- validate a ProofNest signature;
- validate a Merkle proof;
- verify the public blockchain anchor;
- download a portable proof bundle;
- verify the bundle without logging in.

---

## 9. Blockchain Architecture

The blockchain should be an evidence anchor, not the primary database.

### Store off-chain

- private evidence;
- documents;
- personal information;
- review notes;
- resource captures;
- internal workflow data;
- access-control policies.

### Store or anchor on-chain

- Evidence Pack Merkle root;
- decision hash;
- timestamp;
- policy/version identifier;
- revocation or supersession event;
- escrow state where applicable.

### Recommended anchoring model

1. Every Evidence Pack receives a SHA-256 hash.
2. Multiple hashes are combined into a Merkle tree.
3. The Merkle root is published periodically.
4. Each customer receives a Merkle inclusion proof.
5. A periodic higher-assurance anchor can be published to Bitcoin through OpenTimestamps.
6. Solana can remain the operational chain for low-cost escrow and frequent events.

This provides:

- low cost;
- public auditability;
- minimal exposure of private data;
- independence from ProofNest’s database;
- future migration between chains;
- portable proof packages.

### Chain abstraction

Users should not need to know:

- which chain was used;
- what gas is;
- how to bridge tokens;
- how to interpret transaction hashes.

The product should display plain-language status and provide technical details only in an advanced verification section.

---

## 10. Identity and Signature Model

ProofNest should separate wallet control from legal or organizational identity.

### Identity levels

**Level 0 — Unverified**

- email;
- wallet;
- public username.

**Level 1 — Account verified**

- verified email;
- verified phone;
- basic fraud checks.

**Level 2 — Person verified**

- identity document;
- liveness;
- KYC provider;
- country and verification date.

**Level 3 — Organization verified**

- legal entity;
- company registry;
- authorized representative;
- domain control;
- beneficial-owner checks where required.

**Level 4 — Professional role verified**

- auditor;
- lawyer;
- inspector;
- certified reviewer;
- marketplace representative;
- government or institutional issuer.

The public page should show the identity assurance level without exposing unnecessary personal data.

### Signatures

Support:

- ProofNest account signatures;
- wallet signatures;
- passkeys;
- organization signing keys;
- qualified or advanced electronic signatures through partners;
- third-party verifiable credentials.

A stolen wallet must not automatically transfer a legal identity or professional role. Identity credentials and signing keys must be revocable and recoverable.

---

## 11. Reviewer Network

### MVP

- one Super Admin;
- explicit manual decisions;
- structured checklist;
- written reasoning;
- complete audit trail.

This is appropriate for learning, calibration, and discovering edge cases.

### Stage 2

- three reviewers per claim;
- blind independent review;
- majority result;
- senior escalation when reviewers disagree;
- discounted cases for customers who consent to their claim being used for reviewer calibration.

### Stage 3

Reviewer reputation should be domain-specific.

Metrics can include:

- agreement with senior reviewers;
- agreement with later verified outcomes;
- evidence-quality assessment;
- decision reversals;
- review time;
- conflict disclosures;
- customer complaints;
- calibration-test performance.

Do not reduce reviewer reputation to a tradable token score.

### Stage 4

External organizations can operate approved reviewer pools:

- marketplace reviewer pool;
- audit-firm pool;
- insurance pool;
- luxury-authentication pool;
- compliance pool.

ProofNest becomes the common evidence and decision protocol.

---

## 12. Product Packages

### 12.1 ProofNest Verify

For applicants and small businesses.

Features:

- create claims;
- submit evidence;
- fund review;
- public verification page;
- QR code;
- downloadable proof certificate;
- renewal and update workflow.

### 12.2 ProofNest Teams

For organizations running internal or partner verification.

Features:

- organization workspace;
- user roles;
- custom claim templates;
- review queues;
- approval rules;
- private evidence;
- branded public pages;
- audit export;
- webhook notifications.

### 12.3 ProofNest Evidence API

For marketplaces, crypto companies, RWA platforms, auditors, and software providers.

Core endpoints:

```http
POST /subjects
POST /resources
POST /snapshots
POST /claims
POST /claims/{id}/evidence
POST /claims/{id}/lock
POST /reviews
POST /decisions
POST /anchors
POST /verifications/{id}/revoke
GET  /verifications/{id}
GET  /proof-bundles/{id}
POST /verify
```

### 12.4 ProofNest Registry

A searchable public registry of verification decisions.

Search by:

- verification ID;
- subject;
- organization;
- resource URL;
- claim type;
- status;
- date;
- hash.

Sensitive or private claims must not be discoverable without authorization.

### 12.5 ProofNest Proof Bundle

A portable ZIP or JSON package containing:

- manifest;
- evidence hashes;
- public metadata;
- decision;
- signatures;
- Merkle proof;
- blockchain anchor;
- verification instructions;
- optional encrypted evidence references.

The bundle should remain verifiable even if ProofNest later becomes unavailable.

---

## 13. Recommended MVP

The MVP should focus on one clear workflow rather than build a universal trust platform immediately.

### MVP objective

Allow an applicant to submit a marketplace-related claim, have it manually reviewed, and receive a publicly verifiable decision tied to an immutable evidence package.

### Required features

1. User and organization accounts.
2. Subject and Resource creation.
3. Configurable Claim Types.
4. Evidence upload.
5. Evidence Pack manifest and hashing.
6. Manual Super Admin review.
7. Structured decision.
8. Public verification page.
9. QR code.
10. Expiration, revocation, and supersession.
11. Card payment (Stripe or equivalent); Solana USDC escrow deferred to the crypto vertical — see Section 32.
12. Batched Merkle anchoring.
13. Downloadable proof bundle.
14. Basic admin audit log.

### Features to postpone

- custom token;
- DAO governance;
- fully decentralized reviewers;
- NFT verification badges;
- complex cross-chain architecture;
- public storage of documents;
- automatic AI final decisions;
- generalized legal-notary claims;
- government integrations;
- consumer wallet application.

AI may assist reviewers, detect missing evidence, classify files, and flag inconsistencies. It should not be presented as the final authority in the MVP.

---

## 14. Crypto and RWA Module

After marketplace verification works, ProofNest can launch a dedicated vertical.

### Product name

**ProofNest Evidence for Crypto**

### Initial workflows

#### Reserve Snapshot

- issuer submits wallet list;
- balances are captured at a fixed block;
- liabilities report is hashed;
- auditor signs the evidence package;
- public page shows scope, timestamp, networks, and limitations.

#### Smart-Contract Release Proof

- source commit is recorded;
- audit report is attached;
- deployed bytecode is linked;
- multisig approval is signed;
- final evidence package is anchored.

#### RWA Ownership Evidence

- issuer submits legal documents;
- qualified reviewer verifies ownership and authority;
- asset, jurisdiction, expiry, and limitations are recorded;
- public verification is linked to the token or asset page.

#### Compliance Decision Trail

- policy version is fixed;
- evidence considered is hashed;
- reviewer signs the decision;
- later changes or overrides create new events rather than overwrite history.

### Important limitation

ProofNest should never describe a reserve or RWA claim as permanently true. It should say:

> “Verified based on the stated evidence, scope, reviewer, and timestamp.”

---

## 15. Business Model

### Applicant-paid verification

Suitable for marketplace sellers and small businesses.

Possible structure:

- fixed submission fee;
- variable reviewer fee;
- escrow-funded claim;
- renewal fee;
- expedited review fee.

### SaaS subscription

Suitable for organizations.

Possible tiers:

- Starter;
- Team;
- Business;
- Enterprise.

Charge by:

- organization;
- active users;
- claim volume;
- evidence storage;
- public verification pages;
- API usage;
- reviewer seats;
- retention period.

### Enterprise infrastructure

- private deployment;
- custom identity integration;
- custom retention;
- SSO;
- data residency;
- dedicated reviewer pool;
- legal and compliance package;
- white-label verification portal.

### Partner revenue

- identity verification;
- electronic signatures;
- auditor and inspector services;
- storage;
- archive services;
- fiat and stablecoin payments.

### Avoid token monetization

A native token is not required for the business model and could:

- confuse enterprise buyers;
- create regulatory exposure;
- make reviewer incentives harder to defend;
- distract from product-market fit;
- turn trust decisions into speculative economics.

USDC escrow is sufficient for blockchain-native payment workflows.

---

## 16. Competitive Advantage

Hashing and timestamping alone are commodities.

ProofNest’s moat must come from the complete verification process.

### Potential moat

- claim-type library;
- evidence requirements by vertical;
- reviewer calibration data;
- domain-specific reviewer network;
- identity and professional-role verification;
- portable proof-bundle standard;
- marketplace and enterprise integrations;
- legal and audit acceptance;
- strong public-verification UX;
- revocation and lifecycle management;
- reputation for neutral, scoped decisions;
- local expertise in Thailand and ASEAN;
- crypto and RWA specialization.

### Strategic principle

> The valuable product is not the blockchain transaction. It is the trusted workflow that produces a defensible decision.

---

## 17. Website Restructure

### Homepage

Recommended structure:

1. Hero: verify evidence and preserve decisions.
2. Explanation of claim, evidence, review, and public result.
3. Primary use cases.
4. How it works.
5. Example verification page.
6. Why independent verification matters.
7. Privacy and blockchain architecture.
8. API and organizational workflows.
9. Pricing or pilot application.
10. Clear limitations and trust model.

### Primary calls to action

- **Submit a Claim**
- **Verify a Proof**
- **Book an Organization Demo**
- **View Example Verification**

### Suggested homepage copy

#### Hero

> **Verify Evidence. Preserve Decisions. Build Trust.**

> ProofNest helps people and organizations submit evidence, review real-world claims, and publish independently verifiable decisions.

#### Three-step explanation

**Submit a claim**  
Define exactly what should be verified and provide supporting evidence.

**Independent review**  
A qualified reviewer assesses a fixed, tamper-evident evidence package.

**Share the result**  
Receive a public verification page, QR code, and portable proof bundle.

#### Trust statement

> ProofNest does not put private documents on a public blockchain. Only cryptographic proofs, timestamps, and decision records are anchored.

---

## 18. Trust and Legal Language

ProofNest should adopt precise language.

### Use

- verified within scope;
- based on submitted evidence;
- reviewed under policy version X;
- valid until;
- independently checkable;
- evidence integrity;
- reviewer decision;
- proof of existence;
- tamper-evident history.

### Avoid

- guaranteed authentic;
- absolute truth;
- legally notarized, unless legally authorized;
- fraud-proof;
- permanently valid;
- trustless real-world verification;
- replaces a licensed professional.

### Standard disclaimer concept

> A ProofNest verification records the result of a defined review process based on the evidence available at the stated time. It does not replace legal, regulatory, technical, or professional advice unless explicitly issued by an authorized provider within the relevant jurisdiction.

---

## 19. Technical Architecture

A simple, explicit architecture is preferable.

### Suggested components

- web frontend;
- public verification frontend;
- backend API;
- PostgreSQL;
- object storage;
- background worker;
- hashing and manifest service;
- signature service;
- blockchain anchor worker;
- Solana escrow program;
- webhook service;
- audit log;
- admin review interface.

### Suggested backend domains

- identity;
- organizations;
- subjects;
- resources;
- claims;
- evidence;
- reviews;
- decisions;
- payments;
- anchors;
- verification;
- audit.

### Storage rules

- immutable evidence object versions;
- append-only audit events;
- explicit state transitions;
- no silent record replacement;
- all critical actions signed or attributable;
- hashes computed server-side and optionally client-side;
- encrypted private evidence;
- retention and deletion policies separated from hash history.

### Event examples

```text
claim.created
evidence.uploaded
evidence_pack.locked
payment.funded
review.assigned
review.completed
decision.published
verification.expired
verification.revoked
verification.superseded
anchor.confirmed
```

---

## 20. Roadmap

### Phase 0 — Repositioning

- update product narrative;
- define claim and evidence language;
- remove overly broad blockchain claims;
- publish example verification;
- select first three Claim Types;
- interview target sellers and marketplaces.

### Phase 1 — Marketplace MVP

- implement generalized claim model;
- evidence upload and hashing;
- manual Super Admin review;
- card payment (escrow deferred, §32);
- public verification page;
- QR code;
- decision lifecycle;
- proof bundle.

### Phase 2 — Reviewer System

- three-reviewer workflow;
- reviewer calibration;
- disagreements and escalation;
- reviewer roles;
- quality metrics;
- customer discount for calibration cases.

### Phase 3 — Organization SaaS

- organization workspaces;
- custom Claim Types;
- private review queues;
- API;
- webhooks;
- branded verification;
- audit export.

### Phase 4 — Crypto and RWA Evidence

- reserve snapshot template;
- smart-contract release template;
- RWA ownership template;
- policy-decision trail;
- Solana USDC escrow (moved from Phase 1, §32);
- auditor and compliance partnerships.

### Phase 5 — Open Verification Protocol

- public schemas;
- external reviewer integrations;
- external applications submitting claims;
- portable proof-bundle specification;
- third-party verification clients;
- marketplace verification becomes one application on top of ProofNest.

---

## 21. First Commercial Experiments

### Experiment 1: Handmade seller verification

Offer a small number of manually reviewed pilot cases.

Measure:

- seller willingness to pay;
- evidence completion rate;
- review time;
- buyer understanding of the public page;
- effect on seller conversion or credibility;
- dispute frequency.

### Experiment 2: Crypto evidence pilot

Recruit one small fund, OTC desk, RWA issuer, or token project.

Anchor:

- one reserve snapshot;
- one approval decision;
- one audit report;
- one policy version.

Measure:

- auditor usefulness;
- integration effort;
- demand for public versus private proofs;
- willingness to pay for recurring evidence.

### Experiment 3: Verification-as-a-service API

Integrate one external platform with:

- claim creation;
- evidence upload;
- decision callback;
- public verification link.

Measure:

- integration time;
- operational savings;
- claim volume;
- required customization;
- support burden.

---

## 22. Success Metrics

### Product

- percentage of submissions reaching a decision;
- median time to complete evidence;
- median review time;
- rate of additional-evidence requests;
- reviewer disagreement rate;
- percentage of verifications renewed;
- revocation and dispute rate.

### Customer

- paid organizations;
- monthly verified claims;
- average revenue per organization;
- repeat submission rate;
- API claim volume;
- verification-page views;
- QR scans;
- proof-bundle downloads.

### Trust

- independently verified proof bundles;
- audit-log integrity checks;
- false-positive and false-negative findings;
- decision reversals;
- identity assurance level;
- reviewer calibration accuracy.

### Financial

- gross margin per review;
- reviewer cost;
- identity-verification cost;
- storage cost;
- blockchain anchoring cost;
- customer acquisition cost;
- renewal revenue.

---

## 23. Key Strategic Decisions

ProofNest should commit to the following:

1. Claims, not documents, are the central product object.
2. Every decision is scoped and time-limited.
3. Evidence versions are immutable.
4. New information creates a new version or decision.
5. Blockchain stores proofs, not private documents.
6. Legal identity is separate from wallet ownership.
7. Human reviewers remain accountable.
8. AI assists but does not silently issue final decisions.
9. No native token is required.
10. Verification must remain independently checkable.
11. The MVP remains simple and manually operated.
12. Marketplace verification is the first application, not the final identity of the platform.

---

## 24. Recommended One-Sentence Pitch

> **ProofNest gives organizations a defensible record of what was claimed, what evidence was reviewed, who made the decision, and whether the record was later changed.**

## 25. Recommended Short Pitch

> ProofNest is evidence verification infrastructure for marketplaces, crypto companies, and other organizations. It collects and locks evidence, supports accountable human review, and publishes scoped verification decisions with tamper-evident timestamps, QR pages, and portable proof bundles.

## 26. Long-Term Vision

ProofNest can become an open verification protocol in which:

- external applications submit claims and evidence;
- different reviewer networks specialize by domain;
- organizations define their own review policies;
- decisions remain portable across marketplaces and platforms;
- evidence stays private;
- public results are independently verifiable;
- revocations and corrections preserve full history;
- blockchain acts as a neutral audit and timestamp layer.

The long-term opportunity is not to create a universal authority that decides what is true.

It is to create the common infrastructure through which evidence-based decisions become transparent, portable, and difficult to rewrite after the fact.

---

## 27. Immediate Next Actions

1. Rewrite the homepage around “claim → evidence → review → verifiable decision.”
2. Publish one complete example verification page.
3. Formalize three initial Claim Types.
4. Implement Evidence Pack versioning and downloadable proof bundles.
5. Add expiration, revocation, and supersession states.
6. Keep the Super Admin reviewer model for the first production cases.
7. Recruit five marketplace-verification pilots.
8. Recruit one crypto or RWA evidence pilot.
9. Produce an API draft before building organization integrations.
10. Remove any language implying that ProofNest alone proves absolute truth or replaces licensed authorities.

---

## 28. Indicative Pricing Framework

The business-model structure in Section 15 needs concrete starting numbers. The figures below are hypotheses to validate in the first commercial experiments (Section 21), not final pricing. Experiment 1 explicitly measures willingness to pay, which is impossible without a published price.

### 28.1 Applicant-paid verification (marketplace wedge)

| Item | Indicative price | Notes |
|---|---|---|
| Standard claim review | $49–$99 | Fixed fee per claim, includes one evidence-revision round |
| Complex claim review | $149–$299 | Manufacturing process, ownership with documents, multi-resource claims |
| Expedited review (48h) | +50% surcharge | Only where reviewer capacity allows |
| Additional evidence round | $19 | Beyond the included round; discourages low-effort submissions |
| Renewal (6–12 months) | 50% of original fee | Re-review against a fresh Evidence Pack |
| Re-issue after revocation | Full price | New claim, new evidence |

Pricing floor: the fee must cover reviewer time at a defensible hourly rate plus identity-verification and anchoring costs. A $49 review that takes a reviewer three hours is a loss; claim types should be scoped so that a standard review fits in 30–60 minutes.

### 28.2 SaaS subscription (organizations)

| Tier | Indicative price | Included |
|---|---|---|
| Starter | $99/mo | 1 workspace, 3 users, 10 claims/mo, standard claim types |
| Team | $349/mo | 10 users, 50 claims/mo, custom claim templates, review queues |
| Business | $999/mo | 25 users, 200 claims/mo, API access, webhooks, branded pages, audit export |
| Enterprise | Custom | SSO, data residency, private deployment, dedicated reviewer pool, SLA |

Overage claims billed per unit at roughly 60–80% of the applicant-paid rate.

### 28.3 API pricing

- per-claim fee tiered by volume (e.g. $25 at low volume, falling toward $8–12 at thousands of claims per month);
- snapshot-only and hash-anchoring calls priced separately and cheaply (cents, not dollars) — these are commodity operations and should not be the profit center;
- decision and review operations carry the margin, consistent with Section 16.

### 28.4 Crypto and RWA vertical

Recurring evidence is the model, not one-off fees:

- reserve snapshot subscription: monthly or per-report, indicatively $500–$2,500/report depending on scope and auditor involvement;
- smart-contract release proof: per-release fee, indicatively $250–$1,000;
- compliance decision trail: seat- and volume-based, folded into Business/Enterprise tiers.

### 28.5 Validation rule

Every price above is a placeholder until Experiments 1–3 produce real data. Publish one price publicly (standard marketplace claim), keep the rest as "from $X" or quote-based, and revise after the first twenty paid cases.

---

## 29. Competitive Landscape

Section 16 states that hashing and timestamping are commodities but does not name competitors. Naming them clarifies positioning and sales objections.

### 29.1 Timestamping and notarization tools

- **OpenTimestamps** — free, open-source Bitcoin timestamping. Not a competitor but a component: ProofNest should use it (Section 9) and be openly compatible. Its existence proves that timestamping alone has near-zero price.
- **OriginStamp, WordProof, and similar blockchain-timestamp SaaS** — sell "proof of existence" for documents and web content. They stop where ProofNest starts: no claim model, no review, no decision lifecycle, no revocation.
- **e-signature and notarization platforms (DocuSign, Notarize, etc.)** — prove that a signature ceremony happened, not that a claim was assessed against evidence. Adjacent, potentially partners for qualified signatures (Section 10).

**Positioning against this group:** they answer "did this file exist at time T"; ProofNest answers "what was claimed, what evidence was reviewed, who decided, and is the decision still valid."

### 29.2 Physical authentication services

- **Entrupy, Real Authentication, and similar luxury authenticators** — device- or expert-based authentication of physical goods. Deep in one vertical, no portable evidence protocol, results usually locked to their platform.
- **Marketplace in-house programs (eBay Authenticity Guarantee, StockX verification, Etsy handmade policy enforcement)** — strong distribution but platform-bound: the verification dies when the listing leaves the platform.

**Positioning against this group:** ProofNest is not the inspector; it is the evidence and decision layer an inspector's conclusion lives in. These services are candidate reviewer pools (Section 11, Stage 4), not enemies. Portability is the wedge: a ProofNest verification survives across platforms.

### 29.3 Crypto attestation and proof-of-reserves

- **Audit firms issuing PoR reports (The Network Firm and others)** — produce the professional opinion; ProofNest anchors and preserves it. Partner, not competitor.
- **Chainlink Proof of Reserve and on-chain oracle feeds** — automated balance attestation, no evidence packages, no human review trail, no liabilities side.
- **Generic attestation registries (EAS-style on-chain attestations)** — open infrastructure for signed statements; no evidence handling, no review workflow, no privacy layer.

**Positioning against this group:** ProofNest binds the off-chain evidence package to the on-chain attestation. Oracles show a number; ProofNest shows what was reviewed behind the number.

### 29.4 Content-provenance standards

- **C2PA / Content Credentials (Truepic, Adobe ecosystem)** — cryptographic provenance for media capture. Complementary: C2PA-signed capture is stronger evidence *input*; ProofNest should accept and prefer it (fits Section 6.6 capture-method metadata) rather than compete with it.

### 29.5 Real competitive risk

The most dangerous competitor is not any of the above. It is:

1. **the spreadsheet plus email status quo** — organizations tolerate weak evidence hygiene until a dispute; the sales motion must sell against inertia, not against a rival product;
2. **a marketplace deciding to build verification in-house** — mitigated by being cheaper than building, neutral across platforms, and API-first;
3. **an AI-verification startup skipping human review entirely** — faster and cheaper on the surface; ProofNest's answer is accountability and defensibility of decisions (Section 23, principles 7–8), which pure-AI verdicts cannot offer to a court or auditor.

---

## 30. Localization and Regional Strategy

Section 16 lists "local expertise in Thailand and ASEAN" as a moat, but the current site and product are English-only and the plan contains no localization work. If the regional advantage is real, it needs concrete steps; if it is not pursued, it should be removed from the moat list.

### 30.1 Language

- **Phase 0–1:** English remains the only product language. Do not fragment copy while the narrative itself is being rewritten.
- **Phase 2+:** add Thai for the public verification page and proof-bundle instructions first — the artifacts a local buyer, platform, or authority actually reads. The application UI can stay English longer; applicants in the wedge segment tolerate English, verifiers may not.
- Public verification pages should carry a language switcher rather than locale-split URLs, so one canonical verification URL serves all readers.

### 30.2 Regional wedge

- Thai and ASEAN handmade, craft, and export sellers on global marketplaces are a concentrated version of the initial wedge: high fraud suspicion from Western buyers, real manufacturing to show, weak existing credibility tools.
- Local presence enables physical-evidence claim types (workshop visits, production inspection) that remote-only competitors cannot review credibly — this, not language, is the defensible part of the regional moat.
- Candidate partners: export promotion bodies, craft associations, marketplace agencies serving ASEAN sellers.

### 30.3 Regulatory notes

- Thailand PDPA (and equivalents across ASEAN) applies to evidence containing personal data: consent capture at submission, retention policies (Section 19 storage rules), and data-residency options for Enterprise become regional requirements, not nice-to-haves.
- Electronic-signature recognition differs by jurisdiction; the qualified-signature partnerships in Section 10 should be selected per target market.
- Do not market verifications as having local legal force (consistent with Section 18) — but do document, per jurisdiction, how a proof bundle can be introduced as evidence.

### 30.4 Decision point

By end of Phase 1, explicitly decide: pursue ASEAN as a strategic wedge (fund Thai localization, local partnerships, physical-evidence claim types) or drop it from the moat list. An unfunded moat claim is worse than none.

---

## 31. Migration and Backward Compatibility

The plan is silent on existing verifications and live URLs. Repositioning must not silently invalidate anything already published — that would violate the product's own core promise (history is never silently rewritten).

### 31.1 Existing public verification pages

- Every verification URL and QR code already issued must keep resolving permanently. QR codes are printed and shared; a dead QR is a public trust failure.
- Existing pages may be restyled and re-worded to the new claim/evidence/decision language, but the recorded facts (what was reviewed, when, by whom) must not be retroactively edited.
- If old pages lack fields the new model requires (scope, limitations, policy version), display them as "not recorded under policy v0" rather than backfilling invented values.

### 31.2 Data model migration

- Map existing records into the Section 6 model: each past verification becomes a Claim with a single Evidence Pack version and a Decision under a designated legacy policy version (e.g. `policy/v0-legacy`).
- Hashes computed under the old flow remain valid; recompute nothing. Where original files exist, generate Evidence Pack manifests referencing the original hashes.
- Anchoring: past verifications that were never anchored can be included in a future Merkle batch — anchored at the batch date, never claimed to be anchored at the original decision date. The anchor timestamp proves existence *by* that time, which is honest and still useful.

### 31.3 Terminology transition

- The public site, templates, and API adopt the new vocabulary (Claim, Evidence Pack, Decision, Scope) in one release, not gradually — mixed vocabulary reads as sloppiness in a trust product.
- Old marketing language flagged in Section 4 ("positioning to avoid") should be located and removed in the same release: site copy, metadata, social profiles, pitch materials.

### 31.4 Deprecation policy going forward

Adopt now, before the API exists:

- verification URLs, proof-bundle formats, and hash algorithms are versioned from day one (`manifest version` already appears in Section 6.7 — extend the same discipline to URLs and bundles);
- a published proof bundle must remain verifiable by the instructions shipped inside it, forever, even after format upgrades;
- API breaking changes require a versioned endpoint and a minimum 12-month sunset for verification-read paths.

---

## 32. Payments Sequencing and Go-to-Market Order

This section revises the payment plan in Sections 7 and 13 and makes the sales sequence explicit. Rationale: technical risk in this product is low; the binding risk is sellability.

### 32.1 Fiat first, escrow second

The original MVP places Solana USDC escrow in the first release. This is wrong for the marketplace wedge:

- the target applicant (an Etsy, eBay, or Vinted seller) does not hold USDC and will not install a wallet to pay a $49–$99 fee;
- wallet setup converts Experiment 1 from "willingness to pay" into "willingness to configure a wallet," contaminating the core validation signal;
- the escrow program is the single highest-effort, highest-risk component in the stack (it holds customer funds and requires an audit), and it delays everything behind it.

Revised sequencing:

1. **Phase 1 (marketplace MVP):** card payment via Stripe or equivalent. Simple order model: paid → refundable until review starts → released on decision. The "funds held until a decision" guarantee is implemented as a refund policy, not a smart contract.
2. **Phase 4 (crypto and RWA vertical):** Solana USDC escrow ships here, where the customer already operates wallets and on-chain escrow is itself a selling point rather than friction.

This changes no architecture: the `payments` domain (Section 19) treats card and escrow as two providers behind one interface, and escrow-related copy is removed from the public site until it exists.

### 32.2 The public verification page is the demo, not the marketing

Early sales cannot rely on the ProofNest brand, because trust in a verification is worth only as much as trust in its issuer — and the issuer is unknown. What the first customers actually buy is the **artifact**: a public verification page they can attach to a listing or send to a counterparty, which raises their conversion or credibility.

Consequences:

- the example verification page (Section 27, action 2) is the product demo and must exist before any paid marketing;
- page quality (clarity, QR, plain-language scope) is a sales feature, not a design detail;
- the pitch to sellers is "a page that sells for you," not "an evidence-integrity protocol." The protocol language is for organizations and investors.

### 32.3 Sales order

1. **Sellers (Experiment 1)** — validation channel, not a business. Expect low volume and one-off revenue. Goal: twenty paid cases, pricing data, a library of real example pages.
2. **Marketplace agencies and brands (parallel, not sequential)** — the first scalable buyer. They aggregate many sellers, feel seller-fraud pain directly, and can resell verification as a service. Begin these conversations during Experiment 1, using its example pages as material.
3. **Platforms and API customers (after track record)** — approach with volume data and live verifications, not slideware.
4. **Crypto and RWA (Phase 4)** — founder-network driven; recurring-revenue model per Section 28.4.

### 32.4 Decision summary

- Stripe-first is a deliberate deviation from "blockchain-native" identity, consistent with Section 9's principle that the blockchain should remain invisible.
- USDC escrow remains on the roadmap where it strengthens sales instead of blocking them.
- No public commitment to escrow timing should appear on the site.

---

## 33. Target Audiences (Founder Clarification, 2026-07-19)

This section supersedes earlier audience ordering wherever they conflict. The primary audiences for ProofNest, in full:

1. **Crypto auditors and compliance consultants** — white-label Evidence Packs and verifiable reports.
2. **Small crypto exchanges and custodians** — proof of reserves, wallet control, and internal procedures.
3. **RWA platforms and token issuers** — binding a token to the documents and state of a real-world asset.
4. **Luxury-goods authentication services** — verifiable QR passports for watches, handbags, art, and collectibles.
5. **Marketplaces** — verification of sellers, listings, origin, and production processes.
6. **Legal and audit firms** — immutable document packages for due diligence and corporate procedures.
7. **Certification and educational organizations** — verifiable diplomas, licenses, and certificates with revocation and expiry.
8. **Insurance companies** — fixing inspection materials and the history of claim handling.
9. **Manufacturers and exporters** — proof of origin, production, and quality control.
10. **Corporate compliance teams** — rewrite-proof logs of decisions, policies, and reporting.

### Launch priority

**Crypto auditors → luxury authenticators → small exchanges/custodians → RWA platforms.**

### Implications

- The public site should speak first to professional evidence workflows (auditors, authenticators, custodians, compliance), with marketplaces as one vertical among several rather than the headline audience.
- The seller-facing $49 flow remains as the self-serve entry point and demo of the machinery, but positioning copy leads with Evidence Packs, verifiable decisions, and anchored audit trails.
- White-label and API packaging (Section 28 SaaS tiers) matter earlier than pure self-serve volume.

---

## Appendix A — Example Claim Type

### Claim Type

**Seller Manufactures the Referenced Product**

### Claim statement

> The applicant materially manufactures or transforms the product shown in the referenced marketplace listing.

### Required evidence

- control of seller account;
- current listing snapshot;
- workshop or production photographs;
- production video;
- raw materials or intermediate-stage evidence;
- dated production evidence;
- applicant identity;
- optional supplier invoices.

### Reviewer questions

- Does the applicant control the account?
- Does the submitted product match the listing?
- Does the evidence show a meaningful manufacturing process?
- Are timestamps and media internally consistent?
- Is there evidence of resale or third-party fulfillment?
- Is additional evidence required?

### Possible decisions

- verified;
- rejected;
- inconclusive;
- additional evidence required.

### Validity

Six or twelve months, depending on claim policy.

### Public wording

> Based on the evidence reviewed on the stated date, ProofNest verified that the applicant demonstrated a manufacturing process consistent with the referenced product. This decision is limited to the submitted evidence, product, seller account, and validity period.

---

## Appendix B — Example Crypto Evidence Record

### Claim

> The issuer demonstrated control of the listed wallets and submitted a liabilities snapshot for the stated reporting time.

### Evidence

- signed wallet messages;
- wallet list;
- block heights;
- balance snapshot;
- liabilities report hash;
- auditor identity;
- methodology;
- exclusions and limitations.

### Public result

- total assets within scope;
- reporting timestamp;
- chains included;
- auditor;
- liabilities methodology;
- Evidence Pack hash;
- decision hash;
- limitations;
- expiration or next reporting date.

### Important wording

The public record should not state that the issuer is permanently solvent. It should state exactly what was reviewed and at what time.

---

## Appendix C — Product Principle

> **ProofNest should make evidence harder to alter, decisions easier to audit, and trust easier to verify—without pretending that software can replace judgment, responsibility, or law.**
