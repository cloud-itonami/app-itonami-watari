<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-watari — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-watari-v1`
- **Display Name**: Watari Moving-Craft Knowledge Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `watariMovingCraftGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `watariMovingCraftGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Craft` (PK: `entityId`) — A moving craft (ship or aircraft) that broadcasts a transponder signal. A craft is a craft, not a person (G4).
- `PositionFix` (PK: `entityId`) — A single as-of position record ingested from a transponder broadcast (AIS or ADS-B), forming part of an append-only trajectory.
- `SeaLane` (PK: `entityId`) — A designated maritime route or corridor used by ships, tracked for traffic concentration and congestion analysis.
- `AirCorridor` (PK: `entityId`) — A designated air route or corridor used by aircraft, tracked for traffic concentration and congestion analysis.
- `Chokepoint` (PK: `entityId`) — A narrow passage or critical junction in sea or air routes where traffic concentration creates elevated risk.
- `ApproachPath` (PK: `entityId`) — A designated approach or descent path for aircraft, used to analyze arrival concentration and sequencing.
