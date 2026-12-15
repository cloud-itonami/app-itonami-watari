import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Craft } from './Craft.js';
import type { Chokepoint } from './Chokepoint.js';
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

export namespace SeaLane {
  export type PropertyKeys =
    | 'chokepointCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResilienceMonitored'
    | 'laneId'
    | 'laneName'
    | 'lastUpdatedTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly chokepoints: Chokepoint.ObjectSet;
    readonly crafts: $SingleLinkAccessor<Craft>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChokepointCount'
     */
    readonly chokepointCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsResilienceMonitored'
     */
    readonly isResilienceMonitored: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaneId'
     */
    readonly laneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LaneName'
     */
    readonly laneName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeaLane, SeaLane.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeaLane.Props = keyof SeaLane.Props,
  > = $Osdk.Instance<SeaLane, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeaLane.Props = keyof SeaLane.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeaLane extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeaLane';
  primaryKeyApiName: 'laneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeaLane.ObjectSet;
    props: SeaLane.Props;
    linksType: SeaLane.Links;
    strictProps: SeaLane.StrictProps;
    requiredProps: 'laneId';
    apiName: 'SeaLane';
    description: 'A named maritime route or corridor through which vessels transit, used to surface concentration and congestion patterns.';
    displayName: 'Sea Lane';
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
      chokepoints: $ObjectMetadata.Link<Chokepoint, true>;
      crafts: $ObjectMetadata.Link<Craft, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'laneId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChokepointCount'
       */
      chokepointCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsResilienceMonitored'
       */
      isResilienceMonitored: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaneId'
       */
      laneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaneName'
       */
      laneName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SeaLane';
    status: 'ACTIVE';
    titleProperty: 'laneId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeaLane = {
  type: 'object',
  apiName: 'SeaLane',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'laneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeaLane',
  },
} satisfies SeaLane & { internalDoNotUseMetadata: { rid: string } } as SeaLane;
