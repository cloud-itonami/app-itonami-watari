import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-watari under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCraft = defineObject({
  apiName: "Craft",
  displayName: "Craft",
  pluralDisplayName: "Crafts",
  description: "A public, transponder-broadcasting moving craft — a ship (AIS) or aircraft (ADS-B). A craft is a craft, not a person (G4).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoOrTailNumber: str(),
    craftType: str(),
    isPubliclyBroadcasting: bool(),
    firstSeenTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPositionFix = defineObject({
  apiName: "PositionFix",
  displayName: "Position Fix",
  pluralDisplayName: "Position Fixs",
  description: "A single as-of position record for a craft, ingested from AIS or ADS-B into the kotoba Datom log as an append-only trajectory point.",
  primaryKeyPropertyApiName: "fixId",
  titlePropertyApiName: "fixId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fixId: str(),
    latitude: dbl(),
    longitude: dbl(),
    speedOverGroundKnots: dbl(),
    headingDegrees: int(),
    fixTimestamp: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaLane = defineObject({
  apiName: "SeaLane",
  displayName: "Sea Lane",
  pluralDisplayName: "Sea Lanes",
  description: "A named maritime route or corridor through which vessels transit, used to surface concentration and congestion patterns.",
  primaryKeyPropertyApiName: "laneId",
  titlePropertyApiName: "laneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    laneId: str(),
    laneName: str(),
    chokepointCount: int(),
    isResilienceMonitored: bool(),
    lastUpdatedTimestamp: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirCorridor = defineObject({
  apiName: "AirCorridor",
  displayName: "Air Corridor",
  pluralDisplayName: "Air Corridors",
  description: "A designated air route or corridor through which aircraft transit, used to surface concentration and approach patterns.",
  primaryKeyPropertyApiName: "corridorId",
  titlePropertyApiName: "corridorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    corridorId: str(),
    corridorName: str(),
    approachPathCount: int(),
    isCollisionAvoidanceActive: bool(),
    lastUpdatedTimestamp: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepoint = defineObject({
  apiName: "Chokepoint",
  displayName: "Chokepoint",
  pluralDisplayName: "Chokepoints",
  description: "A narrow passage or constrained zone where craft traffic concentrates, monitored for congestion and resilience.",
  primaryKeyPropertyApiName: "chokepointId",
  titlePropertyApiName: "chokepointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chokepointId: str(),
    chokepointName: str(),
    congestionLevel: int(),
    isMonitored: bool(),
    lastAssessedTimestamp: ts(),
    laneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApproachPath = defineObject({
  apiName: "ApproachPath",
  displayName: "Approach Path",
  pluralDisplayName: "Approach Paths",
  description: "A designated approach or descent path for aircraft arriving at or departing from an airport or airfield.",
  primaryKeyPropertyApiName: "pathId",
  titlePropertyApiName: "pathId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pathId: str(),
    pathName: str(),
    runwayDesignator: str(),
    isSafetyMonitored: bool(),
    lastUpdatedTimestamp: ts(),
    corridorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCraftHasPositionFix = defineLink({
  apiName: "craftHasPositionFix",
  one: {
    object: objCraft,
    metadata: {
      apiName: "positionFixes",
      displayName: "positionFixes",
      pluralDisplayName: "positionFixes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPositionFix,
    metadata: {
      apiName: "craft",
      displayName: "craft",
      pluralDisplayName: "craft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCraftTransitsSeaLane = defineLink({
  apiName: "craftTransitsSeaLane",
  one: {
    object: objCraft,
    metadata: {
      apiName: "seaLanes",
      displayName: "seaLanes",
      pluralDisplayName: "seaLanes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeaLane,
    metadata: {
      apiName: "crafts",
      displayName: "crafts",
      pluralDisplayName: "crafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCraftTransitsAirCorridor = defineLink({
  apiName: "craftTransitsAirCorridor",
  one: {
    object: objCraft,
    metadata: {
      apiName: "airCorridors",
      displayName: "airCorridors",
      pluralDisplayName: "airCorridors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirCorridor,
    metadata: {
      apiName: "crafts",
      displayName: "crafts",
      pluralDisplayName: "crafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeaLaneContainsChokepoint = defineLink({
  apiName: "seaLaneContainsChokepoint",
  one: {
    object: objSeaLane,
    metadata: {
      apiName: "chokepoints",
      displayName: "chokepoints",
      pluralDisplayName: "chokepoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepoint,
    metadata: {
      apiName: "seaLane",
      displayName: "seaLane",
      pluralDisplayName: "seaLane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "laneId",
});

export const linkAirCorridorContainsApproachPath = defineLink({
  apiName: "airCorridorContainsApproachPath",
  one: {
    object: objAirCorridor,
    metadata: {
      apiName: "approachPaths",
      displayName: "approachPaths",
      pluralDisplayName: "approachPaths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApproachPath,
    metadata: {
      apiName: "airCorridor",
      displayName: "airCorridor",
      pluralDisplayName: "airCorridor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "corridorId",
});

export const actionIngestPositionFix = defineCreateObjectAction({
  objectType: objPositionFix,
  apiName: "ingest-position-fix",
  displayName: "Ingest Position Fix",
  description: "Append a new as-of position fix for a craft into the kotoba Datom log from AIS or ADS-B broadcast data.",
  status: "active",
  parameterConfiguration: {
    fixId: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    speedOverGroundKnots: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCraft = defineCreateObjectAction({
  objectType: objCraft,
  apiName: "register-craft",
  displayName: "Register Craft",
  description: "Register a new publicly broadcasting craft (ship or aircraft) into the moving-craft knowledge graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoOrTailNumber: reqStr(),
    craftType: reqStr(),
    isPubliclyBroadcasting: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLane = defineCreateObjectAction({
  objectType: objSeaLane,
  apiName: "register-lane",
  displayName: "Register Lane",
  description: "Register or update a sea lane definition including its chokepoint associations.",
  status: "active",
  parameterConfiguration: {
    laneId: reqStr(),
    laneName: reqStr(),
    chokepointCount: reqInt(),
    isResilienceMonitored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCorridor = defineCreateObjectAction({
  objectType: objAirCorridor,
  apiName: "register-corridor",
  displayName: "Register Corridor",
  description: "Register or update an air corridor definition including its approach path associations.",
  status: "active",
  parameterConfiguration: {
    corridorId: reqStr(),
    corridorName: reqStr(),
    approachPathCount: reqInt(),
    isCollisionAvoidanceActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeConcentration = defineCreateObjectAction({
  objectType: objChokepoint,
  apiName: "analyze-concentration",
  displayName: "Analyze Concentration",
  description: "Run aggregate concentration analysis across craft trajectories to update congestion levels and resilience metrics.",
  status: "active",
  parameterConfiguration: {
    chokepointId: reqStr(),
    chokepointName: reqStr(),
    congestionLevel: reqInt(),
    isMonitored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMeshRouteCraft = defineCreateObjectAction({
  objectType: objCraft,
  apiName: "mesh-route-craft",
  displayName: "Mesh Route Craft",
  description: "Route a craft's current position through the kotoba mesh for safety, collision-avoidance, or congestion-easing evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoOrTailNumber: reqStr(),
    craftType: reqStr(),
    isPubliclyBroadcasting: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
