import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-keiei under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCxoRole = defineObject({
  apiName: "CxoRole",
  displayName: "CXO Role",
  pluralDisplayName: "CXO Roles",
  description: "Public plaintext record of a C-suite role seat including AI mode and escalation path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleTitle: str(),
    seatOccupied: bool(),
    aiMode: str(),
    autonomousDecisionClass: str(),
    escalationTarget: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCxoDecision = defineObject({
  apiName: "CxoDecision",
  displayName: "CXO Decision",
  pluralDisplayName: "CXO Decisions",
  description: "E2E-encrypted decision record containing subject, rationale, and principal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subject: str(),
    rationale: str(),
    principal: str(),
    decisionTimestamp: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBudgetAnalysis = defineObject({
  apiName: "BudgetAnalysis",
  displayName: "Budget Analysis",
  pluralDisplayName: "Budget Analysises",
  description: "Financial budget analysis artifact such as the 100k JPY analysis or GPU pricing breakdown.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    analysisTitle: str(),
    totalBudgetJpy: dbl(),
    analysisDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Profile",
  pluralDisplayName: "Hermes Profiles",
  description: "Hermes daemon profile configuration for the keiei management daemon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    cronJobCount: int(),
    isActive: bool(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "Evidence artifact produced by the keiei_evidence.py script for audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    sourceScript: str(),
    generatedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoleHasDecision = defineLink({
  apiName: "roleHasDecision",
  one: {
    object: objCxoRole,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCxoDecision,
    metadata: {
      apiName: "role",
      displayName: "role",
      pluralDisplayName: "role",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionInformsBudget = defineLink({
  apiName: "decisionInformsBudget",
  one: {
    object: objCxoDecision,
    metadata: {
      apiName: "budgetAnalyses",
      displayName: "budgetAnalyses",
      pluralDisplayName: "budgetAnalyses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBudgetAnalysis,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileProducesEvidence = defineLink({
  apiName: "profileProducesEvidence",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "evidenceArtifacts",
      displayName: "evidenceArtifacts",
      pluralDisplayName: "evidenceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoleOverseesProfile = defineLink({
  apiName: "roleOverseesProfile",
  one: {
    object: objCxoRole,
    metadata: {
      apiName: "managedProfiles",
      displayName: "managedProfiles",
      pluralDisplayName: "managedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesProfile,
    metadata: {
      apiName: "overseeingRole",
      displayName: "overseeingRole",
      pluralDisplayName: "overseeingRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceSupportsDecision = defineLink({
  apiName: "evidenceSupportsDecision",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "supportingDecisions",
      displayName: "supportingDecisions",
      pluralDisplayName: "supportingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCxoDecision,
    metadata: {
      apiName: "evidence",
      displayName: "evidence",
      pluralDisplayName: "evidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCxoSeat = defineCreateObjectAction({
  objectType: objCxoRole,
  apiName: "register-cxo-seat",
  displayName: "Register CXO Seat",
  description: "Create or update a CXO role entry in the public plaintext registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleTitle: reqStr(),
    seatOccupied: reqBool(),
    aiMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealDecisionRecord = defineCreateObjectAction({
  objectType: objCxoDecision,
  apiName: "seal-decision-record",
  displayName: "Seal Decision Record",
  description: "Encrypt and seal a decision record via sdk.encryptedWrite with specified recipients.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subject: reqStr(),
    rationale: reqStr(),
    principal: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBudgetAnalysis = defineCreateObjectAction({
  objectType: objBudgetAnalysis,
  apiName: "approve-budget-analysis",
  displayName: "Approve Budget Analysis",
  description: "Mark a budget analysis as approved by the responsible CXO.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    analysisTitle: reqStr(),
    totalBudgetJpy: reqDbl(),
    analysisDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "sync-hermes-profile",
  displayName: "Sync Hermes Profile",
  description: "Trigger a synchronization of the Hermes daemon profile configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    cronJobCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateEvidence = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "generate-evidence",
  displayName: "Generate Evidence",
  description: "Run the keiei_evidence.py script to produce a new evidence artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    sourceScript: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
