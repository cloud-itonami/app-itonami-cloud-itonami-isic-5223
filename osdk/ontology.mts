import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAerodromeFacility = defineObject({
  apiName: "AerodromeFacility",
  displayName: "Aerodrome Facility",
  pluralDisplayName: "Aerodrome Facilitys",
  description: "A licensed airport or aerodrome site with safety-certification scope, runway/taxiway inventory, and operational permits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    certificationLevel: str(),
    runwayCount: int(),
    apronAreaSquareMeters: dbl(),
    lastSafetyAudit: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroundHandlingService = defineObject({
  apiName: "GroundHandlingService",
  displayName: "Ground Handling Service",
  pluralDisplayName: "Ground Handling Services",
  description: "A third-party ground-handling service contract covering baggage, fueling, catering, or aircraft turnaround for a specific airline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCode: str(),
    serviceCategory: str(),
    turnaroundTimeMinutes: int(),
    costPerOperation: dbl(),
    contractStart: ts(),
    contractEnd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunwayInspectionRecord = defineObject({
  apiName: "RunwayInspectionRecord",
  displayName: "Runway Inspection Record",
  pluralDisplayName: "Runway Inspection Records",
  description: "A robotics-assisted inspection event for a runway or taxiway surface, capturing condition findings and remediation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    surfaceType: str(),
    robotId: str(),
    defectCount: int(),
    severityScore: dbl(),
    inspectionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlotBookingRecord = defineObject({
  apiName: "SlotBookingRecord",
  displayName: "Slot Booking Record",
  pluralDisplayName: "Slot Booking Records",
  description: "An air traffic control slot allocation or booking for an aircraft movement at the aerodrome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotReference: str(),
    aircraftRegistration: str(),
    movementType: str(),
    scheduledTime: ts(),
    actualTime: ts(),
    delayMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyCertification = defineObject({
  apiName: "SafetyCertification",
  displayName: "Safety Certification",
  pluralDisplayName: "Safety Certifications",
  description: "A regulatory safety certification or license held by the ground-handling operator or aerodrome facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateId: str(),
    issuingAuthority: str(),
    certificateType: str(),
    validFrom: ts(),
    validUntil: ts(),
    isRenewable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationEntry = defineObject({
  apiName: "ReconciliationEntry",
  displayName: "Reconciliation Entry",
  pluralDisplayName: "Reconciliation Entrys",
  description: "A financial or operational reconciliation record between the ground-handling operator and an airline for a completed service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reconciliationId: str(),
    amountJpy: dbl(),
    status: str(),
    settledAt: ts(),
    discrepancyFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityOperatesService = defineLink({
  apiName: "facilityOperatesService",
  one: {
    object: objAerodromeFacility,
    metadata: {
      apiName: "operatedServices",
      displayName: "operatedServices",
      pluralDisplayName: "operatedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundHandlingService,
    metadata: {
      apiName: "operatingFacility",
      displayName: "operatingFacility",
      pluralDisplayName: "operatingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceCoversInspection = defineLink({
  apiName: "serviceCoversInspection",
  one: {
    object: objGroundHandlingService,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunwayInspectionRecord,
    metadata: {
      apiName: "coveredService",
      displayName: "coveredService",
      pluralDisplayName: "coveredService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityHoldsCertification = defineLink({
  apiName: "facilityHoldsCertification",
  one: {
    object: objAerodromeFacility,
    metadata: {
      apiName: "heldCertifications",
      displayName: "heldCertifications",
      pluralDisplayName: "heldCertifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyCertification,
    metadata: {
      apiName: "certifyingFacility",
      displayName: "certifyingFacility",
      pluralDisplayName: "certifyingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSlotAssignedToService = defineLink({
  apiName: "slotAssignedToService",
  one: {
    object: objSlotBookingRecord,
    metadata: {
      apiName: "assignedSlots",
      displayName: "assignedSlots",
      pluralDisplayName: "assignedSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundHandlingService,
    metadata: {
      apiName: "slotAssignment",
      displayName: "slotAssignment",
      pluralDisplayName: "slotAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceGeneratesReconciliation = defineLink({
  apiName: "serviceGeneratesReconciliation",
  one: {
    object: objGroundHandlingService,
    metadata: {
      apiName: "reconciliationEntries",
      displayName: "reconciliationEntries",
      pluralDisplayName: "reconciliationEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationEntry,
    metadata: {
      apiName: "generatingService",
      displayName: "generatingService",
      pluralDisplayName: "generatingService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAerodromeFacility = defineCreateObjectAction({
  objectType: objAerodromeFacility,
  apiName: "register-aerodrome-facility",
  displayName: "Register Aerodrome Facility",
  description: "Create a new aerodrome facility record with initial safety certification scope and runway inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityCode: reqStr(),
    certificationLevel: reqStr(),
    runwayCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateGroundHandlingContract = defineCreateObjectAction({
  objectType: objGroundHandlingService,
  apiName: "initiate-ground-handling-contract",
  displayName: "Initiate Ground Handling Contract",
  description: "Open a new ground-handling service contract between the operator and an airline for baggage, fueling, or turnaround.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceCode: reqStr(),
    serviceCategory: reqStr(),
    turnaroundTimeMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRoboticInspection = defineCreateObjectAction({
  objectType: objRunwayInspectionRecord,
  apiName: "log-robotic-inspection",
  displayName: "Log Robotic Inspection",
  description: "Record a robotics-assisted runway or taxiway inspection result including defect count and severity score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    surfaceType: reqStr(),
    robotId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateAtcSlot = defineCreateObjectAction({
  objectType: objSlotBookingRecord,
  apiName: "allocate-atc-slot",
  displayName: "Allocate ATC Slot",
  description: "Book or allocate an air traffic control slot for an aircraft movement at the aerodrome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slotReference: reqStr(),
    aircraftRegistration: reqStr(),
    movementType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewSafetyCertification = defineCreateObjectAction({
  objectType: objSafetyCertification,
  apiName: "renew-safety-certification",
  displayName: "Renew Safety Certification",
  description: "Extend the validity period of an existing safety certification or ground-handling license.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateId: reqStr(),
    issuingAuthority: reqStr(),
    certificateType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleReconciliationEntry = defineCreateObjectAction({
  objectType: objReconciliationEntry,
  apiName: "settle-reconciliation-entry",
  displayName: "Settle Reconciliation Entry",
  description: "Mark a reconciliation entry as settled after matching with the airline's financial records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reconciliationId: reqStr(),
    amountJpy: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
