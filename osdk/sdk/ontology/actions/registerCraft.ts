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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isTransponderActive: {
      displayName: 'IsTransponderActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSeenTimestamp: {
      displayName: 'LastSeenTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new moving craft (ship or aircraft) into the watari knowledge graph from a transponder broadcast source.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly craftType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imoOrTailNumber: ActionParam.PrimitiveType<'string'>;

    readonly isTransponderActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSeenTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new moving craft (ship or aircraft) into the watari knowledge graph from a transponder broadcast source.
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
 * Register a new moving craft (ship or aircraft) into the watari knowledge graph from a transponder broadcast source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} craftType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} imoOrTailNumber
 * @param {ActionParam.PrimitiveType<"boolean">} isTransponderActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCraft extends ActionDefinition<registerCraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCraft';
    description: 'Register a new moving craft (ship or aircraft) into the watari knowledge graph from a transponder broadcast source.';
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
