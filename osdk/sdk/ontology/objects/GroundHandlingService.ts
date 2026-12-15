import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AerodromeFacility } from './AerodromeFacility.js';
import type { RunwayInspectionRecord } from './RunwayInspectionRecord.js';
import type { SlotBookingRecord } from './SlotBookingRecord.js';
import type { ReconciliationEntry } from './ReconciliationEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GroundHandlingService {
  export type PropertyKeys =
    | 'contractEnd'
    | 'contractStart'
    | 'costPerOperation'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'serviceCategory'
    | 'serviceCode'
    | 'turnaroundTimeMinutes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspectionRecords: RunwayInspectionRecord.ObjectSet;
    readonly operatingFacility: $SingleLinkAccessor<AerodromeFacility>;
    readonly reconciliationEntries: ReconciliationEntry.ObjectSet;
    readonly slotAssignment: $SingleLinkAccessor<SlotBookingRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractEnd'
     */
    readonly contractEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractStart'
     */
    readonly contractStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CostPerOperation'
     */
    readonly costPerOperation: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCategory'
     */
    readonly serviceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCode'
     */
    readonly serviceCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TurnaroundTimeMinutes'
     */
    readonly turnaroundTimeMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GroundHandlingService, GroundHandlingService.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroundHandlingService.Props = keyof GroundHandlingService.Props,
  > = $Osdk.Instance<GroundHandlingService, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroundHandlingService.Props = keyof GroundHandlingService.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GroundHandlingService extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GroundHandlingService';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GroundHandlingService.ObjectSet;
    props: GroundHandlingService.Props;
    linksType: GroundHandlingService.Links;
    strictProps: GroundHandlingService.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GroundHandlingService';
    description: 'A third-party ground-handling service contract covering baggage, fueling, catering, or aircraft turnaround for a specific airline.';
    displayName: 'Ground Handling Service';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      inspectionRecords: $ObjectMetadata.Link<RunwayInspectionRecord, true>;
      operatingFacility: $ObjectMetadata.Link<AerodromeFacility, false>;
      reconciliationEntries: $ObjectMetadata.Link<ReconciliationEntry, true>;
      slotAssignment: $ObjectMetadata.Link<SlotBookingRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractEnd'
       */
      contractEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractStart'
       */
      contractStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CostPerOperation'
       */
      costPerOperation: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCategory'
       */
      serviceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCode'
       */
      serviceCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TurnaroundTimeMinutes'
       */
      turnaroundTimeMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GroundHandlingService';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GroundHandlingService = {
  type: 'object',
  apiName: 'GroundHandlingService',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GroundHandlingService',
  },
} satisfies GroundHandlingService & { internalDoNotUseMetadata: { rid: string } } as GroundHandlingService;
