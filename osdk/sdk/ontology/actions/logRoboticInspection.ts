import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRoboticInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    surfaceType: {
      displayName: 'SurfaceType';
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
   * Record a robotics-assisted runway or taxiway inspection result including defect count and severity score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly severityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly surfaceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a robotics-assisted runway or taxiway inspection result including defect count and severity score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRoboticInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRoboticInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a robotics-assisted runway or taxiway inspection result including defect count and severity score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"double">} [severityScore]
 * @param {ActionParam.PrimitiveType<"string">} surfaceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRoboticInspection extends ActionDefinition<logRoboticInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRoboticInspection';
    description: 'Record a robotics-assisted runway or taxiway inspection result including defect count and severity score.';
    displayName: 'Log Robotic Inspection';
    modifiedEntities: {
      RunwayInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logRoboticInspection.ParamsDefinition;
    rid: 'ri.action.log-robotic-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-robotic-inspection';

    signatures: logRoboticInspection.Signatures;
  };
  apiName: 'logRoboticInspection';
  type: 'action';
  unsanitizedApiName: 'log-robotic-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRoboticInspection: logRoboticInspection = {
  apiName: 'logRoboticInspection',
  type: 'action',
  unsanitizedApiName: 'log-robotic-inspection',
  osdkMetadata: $osdkMetadata,
};
