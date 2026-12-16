export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keiei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keiei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keieicxoledger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeiei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keiei CXO Ledger" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the CXO role registry and sealed decision ledger of the keiei management daemon, separating public role metadata from encrypted decision content." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "keieiCxoLedgerToRepositoryAnchor",
    "fromObject": "CxoRole",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "keieiCxoLedgerToCanonicalParent",
    "fromObject": "CxoRole",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/keiei-cxo-ledger-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CxoRole": "entityId",
  "CxoDecision": "entityId",
  "EvidenceArtifact": "entityId",
  "HermesProfile": "entityId",
  "BudgetAnalysis": "entityId",
  "DecisionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cxo-seat": {
    "objectType": "CxoRole",
    "primaryKey": "entityId"
  },
  "seal-decision-record": {
    "objectType": "DecisionRecord",
    "primaryKey": "entityId"
  },
  "generate-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "approve-budget-analysis": {
    "objectType": "BudgetAnalysis",
    "primaryKey": "entityId"
  },
  "sync-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
