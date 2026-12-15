export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keiei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keiei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keieicxoledger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeiei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keiei CXO Ledger" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the CXO role registry and encrypted decision ledger on AT Protocol, separating public role metadata from E2E-encrypted decision content." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "BudgetAnalysis": "entityId",
  "HermesProfile": "entityId",
  "EvidenceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cxo-seat": {
    "objectType": "CxoRole",
    "primaryKey": "entityId"
  },
  "seal-decision-record": {
    "objectType": "CxoDecision",
    "primaryKey": "entityId"
  },
  "approve-budget-analysis": {
    "objectType": "BudgetAnalysis",
    "primaryKey": "entityId"
  },
  "sync-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  },
  "generate-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
