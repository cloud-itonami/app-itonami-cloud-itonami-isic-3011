import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordNdtDefect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRepaired: {
      displayName: 'IsRepaired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jointId: {
      displayName: 'JointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ndtMethod: {
      displayName: 'NdtMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ndtPassDate: {
      displayName: 'NdtPassDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    weldProcess: {
      displayName: 'WeldProcess';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a defect found during non-destructive testing on a weld joint, incrementing the defect count and flagging for potential repair.
   */
  export interface Params {
    readonly blockId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRepaired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jointId: ActionParam.PrimitiveType<'string'>;

    readonly ndtMethod: ActionParam.PrimitiveType<'string'>;

    readonly ndtPassDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weldProcess: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a defect found during non-destructive testing on a weld joint, incrementing the defect count and flagging for potential repair.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordNdtDefect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordNdtDefect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a defect found during non-destructive testing on a weld joint, incrementing the defect count and flagging for potential repair.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blockId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRepaired]
 * @param {ActionParam.PrimitiveType<"string">} jointId
 * @param {ActionParam.PrimitiveType<"string">} ndtMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [ndtPassDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weldProcess
 */
export interface recordNdtDefect extends ActionDefinition<recordNdtDefect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordNdtDefect';
    description: 'Logs a defect found during non-destructive testing on a weld joint, incrementing the defect count and flagging for potential repair.';
    displayName: 'Record NDT Defect';
    modifiedEntities: {
      WeldJoint: {
        created: true;
        modified: false;
      };
    };
    parameters: recordNdtDefect.ParamsDefinition;
    rid: 'ri.action.record-ndt-defect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-ndt-defect';

    signatures: recordNdtDefect.Signatures;
  };
  apiName: 'recordNdtDefect';
  type: 'action';
  unsanitizedApiName: 'record-ndt-defect';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordNdtDefect: recordNdtDefect = {
  apiName: 'recordNdtDefect',
  type: 'action',
  unsanitizedApiName: 'record-ndt-defect',
  osdkMetadata: $osdkMetadata,
};
