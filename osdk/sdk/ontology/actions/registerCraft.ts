import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCraft {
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
   * Register a new publicly broadcasting craft (ship or aircraft) into the moving-craft knowledge graph.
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
     * Register a new publicly broadcasting craft (ship or aircraft) into the moving-craft knowledge graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new publicly broadcasting craft (ship or aircraft) into the moving-craft knowledge graph.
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
export interface registerCraft extends ActionDefinition<registerCraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCraft';
    description: 'Register a new publicly broadcasting craft (ship or aircraft) into the moving-craft knowledge graph.';
    displayName: 'Register Craft';
    modifiedEntities: {
      Craft: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCraft.ParamsDefinition;
    rid: 'ri.action.register-craft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-craft';

    signatures: registerCraft.Signatures;
  };
  apiName: 'registerCraft';
  type: 'action';
  unsanitizedApiName: 'register-craft';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCraft: registerCraft = {
  apiName: 'registerCraft',
  type: 'action',
  unsanitizedApiName: 'register-craft',
  osdkMetadata: $osdkMetadata,
};
