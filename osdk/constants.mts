export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-0150-usa-afbf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-01-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedfarmingindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc0150UsaAf" as const;
export const ONTOLOGY_DISPLAY_NAME = "AFBF Mixed Farming Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the American Farm Bureau Federation's industry rule and policy-statement catalog aligned to ISIC 0150 (mixed farming), governing compliance facts across crop and livestock sub-association" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixed-farming-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "SubAssociation": "entityId",
  "ComplianceFact": "entityId",
  "PolicyCommittee": "entityId",
  "AuditLedgerEntry": "entityId",
  "RegulatoryTransparencyRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule-statement": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "charter-policy-committee": {
    "objectType": "PolicyCommittee",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "publish-transparency-disclosure": {
    "objectType": "RegulatoryTransparencyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
