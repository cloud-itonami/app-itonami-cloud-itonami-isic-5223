import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAerodromeFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apronAreaSquareMeters: {
      displayName: 'ApronAreaSquareMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    facilityCode: {
      displayName: 'FacilityCode';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSafetyAudit: {
      displayName: 'LastSafetyAudit';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runwayCount: {
      displayName: 'RunwayCount';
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
   * Create a new aerodrome facility record with initial safety certification scope and runway inventory.
   */
  export interface Params {
    readonly apronAreaSquareMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSafetyAudit?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runwayCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new aerodrome facility record with initial safety certification scope and runway inventory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAerodromeFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAerodromeFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new aerodrome facility record with initial safety certification scope and runway inventory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [apronAreaSquareMeters]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSafetyAudit]
 * @param {ActionParam.PrimitiveType<"integer">} runwayCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAerodromeFacility extends ActionDefinition<registerAerodromeFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAerodromeFacility';
    description: 'Create a new aerodrome facility record with initial safety certification scope and runway inventory.';
    displayName: 'Register Aerodrome Facility';
    modifiedEntities: {
      AerodromeFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAerodromeFacility.ParamsDefinition;
    rid: 'ri.action.register-aerodrome-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-aerodrome-facility';

    signatures: registerAerodromeFacility.Signatures;
  };
  apiName: 'registerAerodromeFacility';
  type: 'action';
  unsanitizedApiName: 'register-aerodrome-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAerodromeFacility: registerAerodromeFacility = {
  apiName: 'registerAerodromeFacility',
  type: 'action',
  unsanitizedApiName: 'register-aerodrome-facility',
  osdkMetadata: $osdkMetadata,
};
