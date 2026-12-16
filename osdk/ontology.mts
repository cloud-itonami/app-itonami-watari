import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCraft = defineObject({
  apiName: "Craft",
  displayName: "Craft",
  pluralDisplayName: "Crafts",
  description: "A moving craft (ship or aircraft) that broadcasts a transponder signal. A craft is a craft, not a person (G4).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoOrTailNumber: str(),
    craftType: str(),
    isTransponderActive: bool(),
    lastSeenTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPositionFix = defineObject({
  apiName: "PositionFix",
  displayName: "Position Fix",
  pluralDisplayName: "Position Fixs",
  description: "A single as-of position record ingested from a transponder broadcast (AIS or ADS-B), forming part of an append-only trajectory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    latitude: dbl(),
    longitude: dbl(),
    speedOverGroundKnots: dbl(),
    headingDegrees: dbl(),
    fixTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaLane = defineObject({
  apiName: "SeaLane",
  displayName: "Sea Lane",
  pluralDisplayName: "Sea Lanes",
  description: "A designated maritime route or corridor used by ships, tracked for traffic concentration and congestion analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    laneName: str(),
    concentrationScore: dbl(),
    isCongested: bool(),
    lastUpdatedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirCorridor = defineObject({
  apiName: "AirCorridor",
  displayName: "Air Corridor",
  pluralDisplayName: "Air Corridors",
  description: "A designated air route or corridor used by aircraft, tracked for traffic concentration and congestion analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    corridorName: str(),
    concentrationScore: dbl(),
    isCongested: bool(),
    lastUpdatedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepoint = defineObject({
  apiName: "Chokepoint",
  displayName: "Chokepoint",
  pluralDisplayName: "Chokepoints",
  description: "A narrow passage or critical junction in sea or air routes where traffic concentration creates elevated risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    riskLevel: str(),
    transitCount: int(),
    lastAssessedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApproachPath = defineObject({
  apiName: "ApproachPath",
  displayName: "Approach Path",
  pluralDisplayName: "Approach Paths",
  description: "A designated approach or descent path for aircraft, used to analyze arrival concentration and sequencing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathName: str(),
    sequencingDelayMinutes: int(),
    isApproachingCapacity: bool(),
    lastUpdatedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCraftPositionFix = defineLink({
  apiName: "craftPositionFix",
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

export const linkCraftNavigatesSeaLane = defineLink({
  apiName: "craftNavigatesSeaLane",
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
      apiName: "craft",
      displayName: "craft",
      pluralDisplayName: "craft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCraftNavigatesAirCorridor = defineLink({
  apiName: "craftNavigatesAirCorridor",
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
      apiName: "craft",
      displayName: "craft",
      pluralDisplayName: "craft",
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
  manyForeignKeyProperty: "entityId",
});

export const linkAirCorridorServesApproachPath = defineLink({
  apiName: "airCorridorServesApproachPath",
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "watariMovingCraftGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "watariMovingCraftGraphGovernedRecords",
      displayName: "watariMovingCraftGraphGovernedRecords",
      pluralDisplayName: "watariMovingCraftGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraft,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "watariMovingCraftGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "watariMovingCraftGraphDomainItems",
      displayName: "watariMovingCraftGraphDomainItems",
      pluralDisplayName: "watariMovingCraftGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraft,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCraft = defineCreateObjectAction({
  objectType: objCraft,
  apiName: "register-craft",
  displayName: "Register Craft",
  description: "Register a new moving craft (ship or aircraft) into the watari knowledge graph from a transponder broadcast source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoOrTailNumber: reqStr(),
    craftType: reqStr(),
    isTransponderActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestPositionFix = defineCreateObjectAction({
  objectType: objPositionFix,
  apiName: "ingest-position-fix",
  displayName: "Ingest Position Fix",
  description: "Append a new as-of position fix record to the craft's trajectory in the kotoba Datom log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionRegisterLane = defineCreateObjectAction({
  objectType: objSeaLane,
  apiName: "register-lane",
  displayName: "Register Lane",
  description: "Register or update a sea lane route definition with initial concentration parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    laneName: reqStr(),
    concentrationScore: reqDbl(),
    isCongested: reqBool(),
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
  description: "Register or update an air corridor route definition with initial concentration parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    corridorName: reqStr(),
    concentrationScore: reqDbl(),
    isCongested: reqBool(),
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
  description: "Assign a craft to one or more sea lanes or air corridors based on its current position and heading.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoOrTailNumber: reqStr(),
    craftType: reqStr(),
    isTransponderActive: reqBool(),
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
  description: "Recalculate traffic concentration scores and risk levels for chokepoints based on current craft positions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokepointName: reqStr(),
    riskLevel: reqStr(),
    transitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
