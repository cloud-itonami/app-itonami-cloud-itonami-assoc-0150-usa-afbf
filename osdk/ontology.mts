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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-0150-usa-afbf under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRuleStatement = defineObject({
  apiName: "IndustryRuleStatement",
  displayName: "Industry Rule Statement",
  pluralDisplayName: "Industry Rule Statements",
  description: "A single rule or policy statement published by the federation governing mixed-farming operations under ISIC 0150.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    statementText: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubAssociation = defineObject({
  apiName: "SubAssociation",
  displayName: "Sub-Association",
  pluralDisplayName: "Sub-Associations",
  description: "A crop or livestock sub-association affiliated with the federation, representing a specific farming vertical.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    foundingYear: int(),
    memberCount: int(),
    primaryCommodity: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a member's compliance status against a specific industry rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factHash: str(),
    verificationTimestamp: ts(),
    complianceScore: dbl(),
    isVerified: bool(),
    sourceAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyCommittee = defineObject({
  apiName: "PolicyCommittee",
  displayName: "Policy Committee",
  pluralDisplayName: "Policy Committees",
  description: "A standing committee within the federation responsible for reviewing, amending, or issuing industry rule statements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    charteredDate: ts(),
    seatCount: int(),
    quorumThreshold: dbl(),
    isChartered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the federation's audit ledger recording governance actions and rule lifecycle events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequence: int(),
    eventTimestamp: ts(),
    actorIdentifier: str(),
    eventDigest: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryTransparencyRecord = defineObject({
  apiName: "RegulatoryTransparencyRecord",
  displayName: "Regulatory Transparency Record",
  pluralDisplayName: "Regulatory Transparency Records",
  description: "A published record documenting the federation's regulatory transparency disclosures for a given reporting period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriod: str(),
    disclosureCount: int(),
    publicationTimestamp: ts(),
    complianceCostReductionPct: dbl(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubAssociationAffiliation = defineLink({
  apiName: "subAssociationAffiliation",
  one: {
    object: objSubAssociation,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "affiliatedSubAssociations",
      displayName: "affiliatedSubAssociations",
      pluralDisplayName: "affiliatedSubAssociations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleComplianceEvidence = defineLink({
  apiName: "ruleComplianceEvidence",
  one: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitteeRuleOversight = defineLink({
  apiName: "committeeRuleOversight",
  one: {
    object: objPolicyCommittee,
    metadata: {
      apiName: "oversightedRules",
      displayName: "oversightedRules",
      pluralDisplayName: "oversightedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "overseeingCommittee",
      displayName: "overseeingCommittee",
      pluralDisplayName: "overseeingCommittee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEventTrail = defineLink({
  apiName: "ledgerEventTrail",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "documentedFacts",
      displayName: "documentedFacts",
      pluralDisplayName: "documentedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "sourceLedgerEntry",
      displayName: "sourceLedgerEntry",
      pluralDisplayName: "sourceLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransparencyDisclosureLink = defineLink({
  apiName: "transparencyDisclosureLink",
  one: {
    object: objRegulatoryTransparencyRecord,
    metadata: {
      apiName: "referencedEntries",
      displayName: "referencedEntries",
      pluralDisplayName: "referencedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencingRecord",
      displayName: "referencingRecord",
      pluralDisplayName: "referencingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishIndustryRuleStatement = defineCreateObjectAction({
  objectType: objIndustryRuleStatement,
  apiName: "publish-industry-rule-statement",
  displayName: "Publish Industry Rule Statement",
  description: "Publishes a new or revised industry rule statement and records the event in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    statementText: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Marks a compliance fact as independently verified and updates the compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factHash: reqStr(),
    verificationTimestamp: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCharterPolicyCommittee = defineCreateObjectAction({
  objectType: objPolicyCommittee,
  apiName: "charter-policy-committee",
  displayName: "Charter Policy Committee",
  description: "Issues a new charter for a policy committee, setting seat count and quorum threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    committeeName: reqStr(),
    charteredDate: reqTs(),
    seatCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry making it immutable and computing its event digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerSequence: reqInt(),
    eventTimestamp: reqTs(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTransparencyDisclosure = defineCreateObjectAction({
  objectType: objRegulatoryTransparencyRecord,
  apiName: "publish-transparency-disclosure",
  displayName: "Publish Transparency Disclosure",
  description: "Publishes a regulatory transparency record for a reporting period and marks it publicly accessible.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportingPeriod: reqStr(),
    disclosureCount: reqInt(),
    publicationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
