export const REPO_FULL_NAME = "cloud-itonami/app-itonami-watari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-watari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watarimovingcraftgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWatari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watari Moving-Craft Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ingesting live transponder-broadcasting craft positions (AIS ships and ADS-B aircraft) into an append-only kotoba Datom trajectory log, surfacing sea-lane, air-corridor, chokepoint, and a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/watari-moving-craft-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Craft": "entityId",
  "PositionFix": "fixId",
  "SeaLane": "laneId",
  "AirCorridor": "corridorId",
  "Chokepoint": "chokepointId",
  "ApproachPath": "pathId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-position-fix": {
    "objectType": "PositionFix",
    "primaryKey": "fixId"
  },
  "register-craft": {
    "objectType": "Craft",
    "primaryKey": "entityId"
  },
  "register-lane": {
    "objectType": "SeaLane",
    "primaryKey": "laneId"
  },
  "register-corridor": {
    "objectType": "AirCorridor",
    "primaryKey": "corridorId"
  },
  "analyze-concentration": {
    "objectType": "Chokepoint",
    "primaryKey": "chokepointId"
  },
  "mesh-route-craft": {
    "objectType": "Craft",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
