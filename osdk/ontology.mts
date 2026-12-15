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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3011 under ADR-2608130100 and ADR-0093.",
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

export const objHullBlock = defineObject({
  apiName: "HullBlock",
  displayName: "Hull Block",
  pluralDisplayName: "Hull Blocks",
  description: "A fabricated steel block forming part of a ship's hull structure, tracked from raw plate intake through welding and NDT screening to class approval.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    blockWeightKg: dbl(),
    plateGrade: str(),
    fabricationPhase: str(),
    isClassApproved: bool(),
    lastUpdated: ts(),
    dispatchId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldJoint = defineObject({
  apiName: "WeldJoint",
  displayName: "Weld Joint",
  pluralDisplayName: "Weld Joints",
  description: "An individual weld seam connecting two steel plates or blocks, with associated NDT screening results and defect records.",
  primaryKeyPropertyApiName: "jointId",
  titlePropertyApiName: "jointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jointId: str(),
    weldProcess: str(),
    ndtMethod: str(),
    defectCount: int(),
    ndtPassDate: ts(),
    isRepaired: bool(),
    blockId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassEvidence = defineObject({
  apiName: "ClassEvidence",
  displayName: "Class Evidence",
  pluralDisplayName: "Class Evidences",
  description: "A document or record issued by a classification society certifying that a hull block or vessel section meets applicable class rules.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    issuingSociety: str(),
    jurisdictionCode: str(),
    issuedAt: ts(),
    isRevoked: bool(),
    validityMonths: int(),
    blockId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatch = defineObject({
  apiName: "RobotDispatch",
  displayName: "Robot Dispatch",
  pluralDisplayName: "Robot Dispatchs",
  description: "A dispatch record for an autonomous or semi-autonomous robot assigned to a hull-block fabrication task, tracking scheduling, telemetry, and completion.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    robotId: str(),
    taskType: str(),
    scheduledStart: ts(),
    completedAt: ts(),
    isOnSchedule: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassRule = defineObject({
  apiName: "ClassRule",
  displayName: "Class Rule",
  pluralDisplayName: "Class Rules",
  description: "A regulatory or classification-society rule defining requirements for hull construction, materials, welding, and inspection within a specific jurisdiction.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCode: str(),
    jurisdiction: str(),
    effectiveFrom: ts(),
    isMandatory: bool(),
    revisionNumber: int(),
    jointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationBatch = defineObject({
  apiName: "FabricationBatch",
  displayName: "Fabrication Batch",
  pluralDisplayName: "Fabrication Batchs",
  description: "A production batch grouping multiple hull blocks scheduled for simultaneous fabrication within a shipyard bay.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    bayNumber: int(),
    blockCount: int(),
    targetCompletion: ts(),
    isBatchComplete: bool(),
    createdBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockContainsWeldJoint = defineLink({
  apiName: "blockContainsWeldJoint",
  one: {
    object: objHullBlock,
    metadata: {
      apiName: "weldJoints",
      displayName: "weldJoints",
      pluralDisplayName: "weldJoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldJoint,
    metadata: {
      apiName: "parentBlock",
      displayName: "parentBlock",
      pluralDisplayName: "parentBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkWeldJointRequiresClassRule = defineLink({
  apiName: "weldJointRequiresClassRule",
  one: {
    object: objWeldJoint,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassRule,
    metadata: {
      apiName: "governingJoint",
      displayName: "governingJoint",
      pluralDisplayName: "governingJoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jointId",
});

export const linkHullBlockHasClassEvidence = defineLink({
  apiName: "hullBlockHasClassEvidence",
  one: {
    object: objHullBlock,
    metadata: {
      apiName: "classEvidences",
      displayName: "classEvidences",
      pluralDisplayName: "classEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassEvidence,
    metadata: {
      apiName: "certifiedBlock",
      displayName: "certifiedBlock",
      pluralDisplayName: "certifiedBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkRobotDispatchAssignedToBlock = defineLink({
  apiName: "robotDispatchAssignedToBlock",
  one: {
    object: objRobotDispatch,
    metadata: {
      apiName: "assignedBlocks",
      displayName: "assignedBlocks",
      pluralDisplayName: "assignedBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHullBlock,
    metadata: {
      apiName: "dispatchRecord",
      displayName: "dispatchRecord",
      pluralDisplayName: "dispatchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const linkFabricationBatchGroupsBlocks = defineLink({
  apiName: "fabricationBatchGroupsBlocks",
  one: {
    object: objFabricationBatch,
    metadata: {
      apiName: "batchBlocks",
      displayName: "batchBlocks",
      pluralDisplayName: "batchBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHullBlock,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionApproveHullBlockClass = defineCreateObjectAction({
  objectType: objHullBlock,
  apiName: "approve-hull-block-class",
  displayName: "Approve Hull Block Class",
  description: "Marks a hull block as class-approved after all associated weld joints have passed NDT screening and required class rules are verified.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    blockWeightKg: reqDbl(),
    plateGrade: reqStr(),
    fabricationPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordNdtDefect = defineCreateObjectAction({
  objectType: objWeldJoint,
  apiName: "record-ndt-defect",
  displayName: "Record NDT Defect",
  description: "Logs a defect found during non-destructive testing on a weld joint, incrementing the defect count and flagging for potential repair.",
  status: "active",
  parameterConfiguration: {
    jointId: reqStr(),
    weldProcess: reqStr(),
    ndtMethod: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueClassEvidence = defineCreateObjectAction({
  objectType: objClassEvidence,
  apiName: "issue-class-evidence",
  displayName: "Issue Class Evidence",
  description: "Creates a new class evidence record for a hull block, validating that all prerequisite NDT and rule-compliance checks are satisfied.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    issuingSociety: reqStr(),
    jurisdictionCode: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objRobotDispatch,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Schedules and assigns a robot to a hull-block fabrication task, recording the dispatch start time and target block.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    robotId: reqStr(),
    taskType: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseFabricationBatch = defineCreateObjectAction({
  objectType: objFabricationBatch,
  apiName: "close-fabrication-batch",
  displayName: "Close Fabrication Batch",
  description: "Marks a fabrication batch as complete when all constituent hull blocks have finished fabrication and passed class approval.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    bayNumber: reqInt(),
    blockCount: reqInt(),
    targetCompletion: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
