import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeFabricationBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bayNumber: {
      displayName: 'BayNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    blockCount: {
      displayName: 'BlockCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdBy: {
      displayName: 'CreatedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isBatchComplete: {
      displayName: 'IsBatchComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetCompletion: {
      displayName: 'TargetCompletion';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a fabrication batch as complete when all constituent hull blocks have finished fabrication and passed class approval.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly bayNumber: ActionParam.PrimitiveType<'integer'>;

    readonly blockCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBatchComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetCompletion: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fabrication batch as complete when all constituent hull blocks have finished fabrication and passed class approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeFabricationBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeFabricationBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a fabrication batch as complete when all constituent hull blocks have finished fabrication and passed class approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"integer">} bayNumber
 * @param {ActionParam.PrimitiveType<"integer">} blockCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [createdBy]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBatchComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} targetCompletion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeFabricationBatch extends ActionDefinition<closeFabricationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeFabricationBatch';
    description: 'Marks a fabrication batch as complete when all constituent hull blocks have finished fabrication and passed class approval.';
    displayName: 'Close Fabrication Batch';
    modifiedEntities: {
      FabricationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: closeFabricationBatch.ParamsDefinition;
    rid: 'ri.action.close-fabrication-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-fabrication-batch';

    signatures: closeFabricationBatch.Signatures;
  };
  apiName: 'closeFabricationBatch';
  type: 'action';
  unsanitizedApiName: 'close-fabrication-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeFabricationBatch: closeFabricationBatch = {
  apiName: 'closeFabricationBatch',
  type: 'action',
  unsanitizedApiName: 'close-fabrication-batch',
  osdkMetadata: $osdkMetadata,
};
