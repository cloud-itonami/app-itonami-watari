import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLane {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chokepointCount: {
      displayName: 'ChokepointCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isResilienceMonitored: {
      displayName: 'IsResilienceMonitored';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    laneId: {
      displayName: 'LaneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    laneName: {
      displayName: 'LaneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register or update a sea lane definition including its chokepoint associations.
   */
  export interface Params {
    readonly chokepointCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResilienceMonitored: ActionParam.PrimitiveType<'boolean'>;

    readonly laneId: ActionParam.PrimitiveType<'string'>;

    readonly laneName: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or update a sea lane definition including its chokepoint associations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLane.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLane.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or update a sea lane definition including its chokepoint associations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} chokepointCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResilienceMonitored
 * @param {ActionParam.PrimitiveType<"string">} laneId
 * @param {ActionParam.PrimitiveType<"string">} laneName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLane extends ActionDefinition<registerLane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLane';
    description: 'Register or update a sea lane definition including its chokepoint associations.';
    displayName: 'Register Lane';
    modifiedEntities: {
      SeaLane: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLane.ParamsDefinition;
    rid: 'ri.action.register-lane';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-lane';

    signatures: registerLane.Signatures;
  };
  apiName: 'registerLane';
  type: 'action';
  unsanitizedApiName: 'register-lane';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLane: registerLane = {
  apiName: 'registerLane',
  type: 'action',
  unsanitizedApiName: 'register-lane',
  osdkMetadata: $osdkMetadata,
};
