export const REPO_FULL_NAME = "cloud-itonami/app-itonami-watari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-watari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watarimovingcraftgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWatari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watari Moving-Craft Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ingesting live transponder-broadcasting craft positions (AIS ships and ADS-B aircraft) into a kotoba Datom log as append-only as-of trajectories, surfacing sea-lane, air-corridor, chokepo" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "watariMovingCraftGraphToRepositoryAnchor",
    "fromObject": "Craft",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "watariMovingCraftGraphToCanonicalParent",
    "fromObject": "Craft",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "PositionFix": "entityId",
  "SeaLane": "entityId",
  "AirCorridor": "entityId",
  "Chokepoint": "entityId",
  "ApproachPath": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-craft": {
    "objectType": "Craft",
    "primaryKey": "entityId"
  },
  "ingest-position-fix": {
    "objectType": "PositionFix",
    "primaryKey": "entityId"
  },
  "register-lane": {
    "objectType": "SeaLane",
    "primaryKey": "entityId"
  },
  "register-corridor": {
    "objectType": "AirCorridor",
    "primaryKey": "entityId"
  },
  "mesh-route-craft": {
    "objectType": "Craft",
    "primaryKey": "entityId"
  },
  "analyze-concentration": {
    "objectType": "Chokepoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
