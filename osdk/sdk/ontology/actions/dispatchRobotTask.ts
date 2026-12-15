import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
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
    isOnSchedule: {
      displayName: 'IsOnSchedule';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taskType: {
      displayName: 'TaskType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Schedules and assigns a robot to a hull-block fabrication task, recording the dispatch start time and target block.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnSchedule?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules and assigns a robot to a hull-block fabrication task, recording the dispatch start time and target block.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules and assigns a robot to a hull-block fabrication task, recording the dispatch start time and target block.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnSchedule]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotTask extends ActionDefinition<dispatchRobotTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotTask';
    description: 'Schedules and assigns a robot to a hull-block fabrication task, recording the dispatch start time and target block.';
    displayName: 'Dispatch Robot Task';
    modifiedEntities: {
      RobotDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotTask.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-task';

    signatures: dispatchRobotTask.Signatures;
  };
  apiName: 'dispatchRobotTask';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotTask: dispatchRobotTask = {
  apiName: 'dispatchRobotTask',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-task',
  osdkMetadata: $osdkMetadata,
};
