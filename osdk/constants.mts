export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3011" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-301-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shipyardhullfabrication" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3011" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shipyard Hull Fabrication Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3011 shipbuilding operations covering hull-block fabrication, weld/NDT screening, class-evidence issuance, and robot block-dispatch for a community shipyard." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shipyard-hull-fabrication-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HullBlock": "blockId",
  "WeldJoint": "jointId",
  "ClassEvidence": "evidenceId",
  "RobotDispatch": "dispatchId",
  "ClassRule": "ruleId",
  "FabricationBatch": "batchId"
} as const;
export const ACTION_BINDINGS = {
  "approve-hull-block-class": {
    "objectType": "HullBlock",
    "primaryKey": "blockId"
  },
  "record-ndt-defect": {
    "objectType": "WeldJoint",
    "primaryKey": "jointId"
  },
  "issue-class-evidence": {
    "objectType": "ClassEvidence",
    "primaryKey": "evidenceId"
  },
  "dispatch-robot-task": {
    "objectType": "RobotDispatch",
    "primaryKey": "dispatchId"
  },
  "close-fabrication-batch": {
    "objectType": "FabricationBatch",
    "primaryKey": "batchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
