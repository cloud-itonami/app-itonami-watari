import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Craft } from './Craft.js';
import type { ApproachPath } from './ApproachPath.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AirCorridor {
  export type PropertyKeys =
    | 'approachPathCount'
    | 'corridorId'
    | 'corridorName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCollisionAvoidanceActive'
    | 'lastUpdatedTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approachPaths: ApproachPath.ObjectSet;
    readonly crafts: $SingleLinkAccessor<Craft>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApproachPathCount'
     */
    readonly approachPathCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorridorId'
     */
    readonly corridorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CorridorName'
     */
    readonly corridorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCollisionAvoidanceActive'
     */
    readonly isCollisionAvoidanceActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedTimestamp'
     */
    readonly lastUpdatedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AirCorridor, AirCorridor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirCorridor.Props = keyof AirCorridor.Props,
  > = $Osdk.Instance<AirCorridor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirCorridor.Props = keyof AirCorridor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AirCorridor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AirCorridor';
  primaryKeyApiName: 'corridorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AirCorridor.ObjectSet;
    props: AirCorridor.Props;
    linksType: AirCorridor.Links;
    strictProps: AirCorridor.StrictProps;
    requiredProps: 'corridorId';
    apiName: 'AirCorridor';
    description: 'A designated air route or corridor through which aircraft transit, used to surface concentration and approach patterns.';
    displayName: 'Air Corridor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approachPaths: $ObjectMetadata.Link<ApproachPath, true>;
      crafts: $ObjectMetadata.Link<Craft, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'corridorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApproachPathCount'
       */
      approachPathCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorridorId'
       */
      corridorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorridorName'
       */
      corridorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCollisionAvoidanceActive'
       */
      isCollisionAvoidanceActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedTimestamp'
       */
      lastUpdatedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AirCorridor';
    status: 'ACTIVE';
    titleProperty: 'corridorId';
    type: 'object';
    visibility: undefined;
  };
}

export const AirCorridor = {
  type: 'object',
  apiName: 'AirCorridor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'corridorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AirCorridor',
  },
} satisfies AirCorridor & { internalDoNotUseMetadata: { rid: string } } as AirCorridor;
