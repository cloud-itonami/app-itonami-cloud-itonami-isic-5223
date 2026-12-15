import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleReconciliationEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountJpy: {
      displayName: 'AmountJpy';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discrepancyFlag: {
      displayName: 'DiscrepancyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    reconciliationId: {
      displayName: 'ReconciliationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Mark a reconciliation entry as settled after matching with the airline's financial records.
   */
  export interface Params {
    readonly amountJpy: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discrepancyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciliationId: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a reconciliation entry as settled after matching with the airline's financial records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleReconciliationEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleReconciliationEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a reconciliation entry as settled after matching with the airline's financial records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountJpy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [discrepancyFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reconciliationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleReconciliationEntry extends ActionDefinition<settleReconciliationEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleReconciliationEntry';
    description: "Mark a reconciliation entry as settled after matching with the airline's financial records.";
    displayName: 'Settle Reconciliation Entry';
    modifiedEntities: {
      ReconciliationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: settleReconciliationEntry.ParamsDefinition;
    rid: 'ri.action.settle-reconciliation-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-reconciliation-entry';

    signatures: settleReconciliationEntry.Signatures;
  };
  apiName: 'settleReconciliationEntry';
  type: 'action';
  unsanitizedApiName: 'settle-reconciliation-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleReconciliationEntry: settleReconciliationEntry = {
  apiName: 'settleReconciliationEntry',
  type: 'action',
  unsanitizedApiName: 'settle-reconciliation-entry',
  osdkMetadata: $osdkMetadata,
};
