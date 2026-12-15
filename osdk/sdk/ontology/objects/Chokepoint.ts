import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeaLane } from './SeaLane.js';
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

export namespace Chokepoint {
  export type PropertyKeys =
    | 'chokepointId'
    | 'chokepointName'
    | 'congestionLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMonitored'
    | 'laneId'
    | 'lastAssessedTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly seaLane: $SingleLinkAccessor<SeaLane>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChokepointId'
     */
    readonly chokepointId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChokepointName'
     */
    readonly chokepointName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CongestionLevel'
     */
    readonly congestionLevel: $PropType['integer'] | undefined;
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
     *   display name: 'IsMonitored'
     */
    readonly isMonitored: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaneId'
     */
    readonly laneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAssessedTimestamp'
     */
    readonly lastAssessedTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Chokepoint, Chokepoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Chokepoint.Props = keyof Chokepoint.Props,
  > = $Osdk.Instance<Chokepoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Chokepoint.Props = keyof Chokepoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Chokepoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Chokepoint';
  primaryKeyApiName: 'chokepointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Chokepoint.ObjectSet;
    props: Chokepoint.Props;
    linksType: Chokepoint.Links;
    strictProps: Chokepoint.StrictProps;
    requiredProps: 'chokepointId';
    apiName: 'Chokepoint';
    description: 'A narrow passage or constrained zone where craft traffic concentrates, monitored for congestion and resilience.';
    displayName: 'Chokepoint';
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
      seaLane: $ObjectMetadata.Link<SeaLane, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chokepointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChokepointId'
       */
      chokepointId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChokepointName'
       */
      chokepointName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CongestionLevel'
       */
      congestionLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsMonitored'
       */
      isMonitored: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaneId'
       */
      laneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAssessedTimestamp'
       */
      lastAssessedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.Chokepoint';
    status: 'ACTIVE';
    titleProperty: 'chokepointId';
    type: 'object';
    visibility: undefined;
  };
}

export const Chokepoint = {
  type: 'object',
  apiName: 'Chokepoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chokepointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Chokepoint',
  },
} satisfies Chokepoint & { internalDoNotUseMetadata: { rid: string } } as Chokepoint;
