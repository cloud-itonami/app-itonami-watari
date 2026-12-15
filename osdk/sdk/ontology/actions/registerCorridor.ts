import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCorridor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approachPathCount: {
      displayName: 'ApproachPathCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    corridorId: {
      displayName: 'CorridorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    corridorName: {
      displayName: 'CorridorName';
      multiplicity: false;
      nullable: false;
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCollisionAvoidanceActive: {
      displayName: 'IsCollisionAvoidanceActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdatedTimestamp: {
      displayName: 'LastUpdatedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register or update an air corridor definition including its approach path associations.
   */
  export interface Params {
    readonly approachPathCount: ActionParam.PrimitiveType<'integer'>;

    readonly corridorId: ActionParam.PrimitiveType<'string'>;

    readonly corridorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCollisionAvoidanceActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or update an air corridor definition including its approach path associations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCorridor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCorridor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or update an air corridor definition including its approach path associations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} approachPathCount
 * @param {ActionParam.PrimitiveType<"string">} corridorId
 * @param {ActionParam.PrimitiveType<"string">} corridorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCollisionAvoidanceActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCorridor extends ActionDefinition<registerCorridor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCorridor';
    description: 'Register or update an air corridor definition including its approach path associations.';
    displayName: 'Register Corridor';
    modifiedEntities: {
      AirCorridor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCorridor.ParamsDefinition;
    rid: 'ri.action.register-corridor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-corridor';

    signatures: registerCorridor.Signatures;
  };
  apiName: 'registerCorridor';
  type: 'action';
  unsanitizedApiName: 'register-corridor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCorridor: registerCorridor = {
  apiName: 'registerCorridor',
  type: 'action',
  unsanitizedApiName: 'register-corridor',
  osdkMetadata: $osdkMetadata,
};
