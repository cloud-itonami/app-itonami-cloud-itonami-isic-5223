import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateGroundHandlingContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractEnd: {
      displayName: 'ContractEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contractStart: {
      displayName: 'ContractStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    costPerOperation: {
      displayName: 'CostPerOperation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    serviceCategory: {
      displayName: 'ServiceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceCode: {
      displayName: 'ServiceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    turnaroundTimeMinutes: {
      displayName: 'TurnaroundTimeMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Open a new ground-handling service contract between the operator and an airline for baggage, fueling, or turnaround.
   */
  export interface Params {
    readonly contractEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contractStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly costPerOperation?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly serviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly serviceCode: ActionParam.PrimitiveType<'string'>;

    readonly turnaroundTimeMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new ground-handling service contract between the operator and an airline for baggage, fueling, or turnaround.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateGroundHandlingContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateGroundHandlingContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new ground-handling service contract between the operator and an airline for baggage, fueling, or turnaround.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [contractEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [contractStart]
 * @param {ActionParam.PrimitiveType<"double">} [costPerOperation]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} serviceCategory
 * @param {ActionParam.PrimitiveType<"string">} serviceCode
 * @param {ActionParam.PrimitiveType<"integer">} turnaroundTimeMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateGroundHandlingContract extends ActionDefinition<initiateGroundHandlingContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateGroundHandlingContract';
    description: 'Open a new ground-handling service contract between the operator and an airline for baggage, fueling, or turnaround.';
    displayName: 'Initiate Ground Handling Contract';
    modifiedEntities: {
      GroundHandlingService: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateGroundHandlingContract.ParamsDefinition;
    rid: 'ri.action.initiate-ground-handling-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-ground-handling-contract';

    signatures: initiateGroundHandlingContract.Signatures;
  };
  apiName: 'initiateGroundHandlingContract';
  type: 'action';
  unsanitizedApiName: 'initiate-ground-handling-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateGroundHandlingContract: initiateGroundHandlingContract = {
  apiName: 'initiateGroundHandlingContract',
  type: 'action',
  unsanitizedApiName: 'initiate-ground-handling-contract',
  osdkMetadata: $osdkMetadata,
};
