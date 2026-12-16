<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-keiei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-keiei-v1`
- **Display Name**: Keiei CXO Ledger
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `keieiCxoLedgerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `keieiCxoLedgerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CxoRole` (PK: `entityId`) — Public-facing CXO seat record holding role identity, human occupancy, AI mode, and autonomous decision class.
- `CxoDecision` (PK: `entityId`) — Sealed decision record containing subject, rationale, and principal; content is encrypted at rest.
- `EvidenceArtifact` (PK: `entityId`) — Generated evidence artifact linked to a decision, produced by the keiei_evidence pipeline.
- `HermesProfile` (PK: `entityId`) — Hermes daemon profile configuration governing scheduled jobs, SOUL directives, and cron orchestration.
- `BudgetAnalysis` (PK: `entityId`) — Financial budget analysis record covering JPY-denominated spend, GPU pricing, and LLM inference cost projections.
- `DecisionRecord` (PK: `entityId`) — Sealed decision record wrapper that binds a CxoDecision to its evidence artifacts and approval chain.
