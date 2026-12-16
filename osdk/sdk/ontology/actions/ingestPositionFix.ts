import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestPositionFix {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    fixTimestamp: {
      displayName: 'FixTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    headingDegrees: {
      displayName: 'HeadingDegrees';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    speedOverGroundKnots: {
      displayName: 'SpeedOverGroundKnots';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Append a new as-of position fix record to the craft's trajectory in the kotoba Datom log.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fixTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDegrees?: ActionParam.PrimitiveType<'double'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly speedOverGroundKnots: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new as-of position fix record to the craft's trajectory in the kotoba Datom log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestPositionFix.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestPositionFix.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new as-of position fix record to the craft's trajectory in the kotoba Datom log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fixTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [headingDegrees]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} speedOverGroundKnots
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestPositionFix extends ActionDefinition<ingestPositionFix.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestPositionFix';
    description: "Append a new as-of position fix record to the craft's trajectory in the kotoba Datom log.";
    displayName: 'Ingest Position Fix';
    modifiedEntities: {
      PositionFix: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestPositionFix.ParamsDefinition;
    rid: 'ri.action.ingest-position-fix';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-position-fix';

    signatures: ingestPositionFix.Signatures;
  };
  apiName: 'ingestPositionFix';
  type: 'action';
  unsanitizedApiName: 'ingest-position-fix';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestPositionFix: ingestPositionFix = {
  apiName: 'ingestPositionFix',
  type: 'action',
  unsanitizedApiName: 'ingest-position-fix',
  osdkMetadata: $osdkMetadata,
};
