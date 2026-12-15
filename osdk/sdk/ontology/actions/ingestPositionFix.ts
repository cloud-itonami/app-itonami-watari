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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fixId: {
      displayName: 'FixId';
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
      type: 'integer';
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
   * Append a new as-of position fix for a craft into the kotoba Datom log from AIS or ADS-B broadcast data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fixId: ActionParam.PrimitiveType<'string'>;

    readonly fixTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDegrees?: ActionParam.PrimitiveType<'integer'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly speedOverGroundKnots: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new as-of position fix for a craft into the kotoba Datom log from AIS or ADS-B broadcast data.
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
 * Append a new as-of position fix for a craft into the kotoba Datom log from AIS or ADS-B broadcast data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fixId
 * @param {ActionParam.PrimitiveType<"timestamp">} [fixTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [headingDegrees]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"double">} speedOverGroundKnots
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestPositionFix extends ActionDefinition<ingestPositionFix.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestPositionFix';
    description: 'Append a new as-of position fix for a craft into the kotoba Datom log from AIS or ADS-B broadcast data.';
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
