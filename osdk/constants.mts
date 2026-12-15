export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airportoperationsgroundhandling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5223" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Airport Operations & Ground Handling" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5223 — airport operation, air traffic control services, and independent third-party ground handling performed on behalf of multiple airlines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/airport-operations-ground-handling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AerodromeFacility": "entityId",
  "GroundHandlingService": "entityId",
  "RunwayInspectionRecord": "entityId",
  "SlotBookingRecord": "entityId",
  "SafetyCertification": "entityId",
  "ReconciliationEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-aerodrome-facility": {
    "objectType": "AerodromeFacility",
    "primaryKey": "entityId"
  },
  "initiate-ground-handling-contract": {
    "objectType": "GroundHandlingService",
    "primaryKey": "entityId"
  },
  "log-robotic-inspection": {
    "objectType": "RunwayInspectionRecord",
    "primaryKey": "entityId"
  },
  "allocate-atc-slot": {
    "objectType": "SlotBookingRecord",
    "primaryKey": "entityId"
  },
  "renew-safety-certification": {
    "objectType": "SafetyCertification",
    "primaryKey": "entityId"
  },
  "settle-reconciliation-entry": {
    "objectType": "ReconciliationEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
