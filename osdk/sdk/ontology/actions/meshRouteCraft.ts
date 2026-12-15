import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace meshRouteCraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    craftType: {
      displayName: 'CraftType';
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firstSeenTimestamp: {
      displayName: 'FirstSeenTimestamp';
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
    imoOrTailNumber: {
      displayName: 'ImoOrTailNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPubliclyBroadcasting: {
      displayName: 'IsPubliclyBroadcasting';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Route a craft's current position through the kotoba mesh for safety, collision-avoidance, or congestion-easing evaluation.
   */
  export interface Params {
    readonly craftType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imoOrTailNumber: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyBroadcasting: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Route a craft's current position through the kotoba mesh for safety, collision-avoidance, or congestion-easing evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: meshRouteCraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<meshRouteCraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Route a craft's current position through the kotoba mesh for safety, collision-avoidance, or congestion-easing evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} craftType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstSeenTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} imoOrTailNumber
 * @param {ActionParam.PrimitiveType<"boolean">} isPubliclyBroadcasting
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface meshRouteCraft extends ActionDefinition<meshRouteCraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'meshRouteCraft';
    description: "Route a craft's current position through the kotoba mesh for safety, collision-avoidance, or congestion-easing evaluation.";
    displayName: 'Mesh Route Craft';
    modifiedEntities: {
      Craft: {
        created: true;
        modified: false;
      };
    };
    parameters: meshRouteCraft.ParamsDefinition;
    rid: 'ri.action.mesh-route-craft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mesh-route-craft';

    signatures: meshRouteCraft.Signatures;
  };
  apiName: 'meshRouteCraft';
  type: 'action';
  unsanitizedApiName: 'mesh-route-craft';
  osdkMetadata: typeof $osdkMetadata;
}

export const meshRouteCraft: meshRouteCraft = {
  apiName: 'meshRouteCraft',
  type: 'action',
  unsanitizedApiName: 'mesh-route-craft',
  osdkMetadata: $osdkMetadata,
};
