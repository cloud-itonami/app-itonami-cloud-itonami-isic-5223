import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewSafetyCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateId: {
      displayName: 'CertificateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificateType: {
      displayName: 'CertificateType';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewable: {
      displayName: 'IsRenewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Extend the validity period of an existing safety certification or ground-handling license.
   */
  export interface Params {
    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly certificateType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extend the validity period of an existing safety certification or ground-handling license.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewSafetyCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewSafetyCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extend the validity period of an existing safety certification or ground-handling license.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"string">} certificateType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewable]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface renewSafetyCertification extends ActionDefinition<renewSafetyCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewSafetyCertification';
    description: 'Extend the validity period of an existing safety certification or ground-handling license.';
    displayName: 'Renew Safety Certification';
    modifiedEntities: {
      SafetyCertification: {
        created: true;
        modified: false;
      };
    };
    parameters: renewSafetyCertification.ParamsDefinition;
    rid: 'ri.action.renew-safety-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-safety-certification';

    signatures: renewSafetyCertification.Signatures;
  };
  apiName: 'renewSafetyCertification';
  type: 'action';
  unsanitizedApiName: 'renew-safety-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewSafetyCertification: renewSafetyCertification = {
  apiName: 'renewSafetyCertification',
  type: 'action',
  unsanitizedApiName: 'renew-safety-certification',
  osdkMetadata: $osdkMetadata,
};
