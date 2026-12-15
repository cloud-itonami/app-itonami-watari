import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AirCorridor } from './AirCorridor.js';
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

export namespace ApproachPath {
  export type PropertyKeys =
    | 'corridorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSafetyMonitored'
    | 'lastUpdatedTimestamp'
    | 'pathId'
    | 'pathName'
    | 'runwayDesignator'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly airCorridor: $SingleLinkAccessor<AirCorridor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CorridorId'
     */
    readonly corridorId: $PropType['string'] | undefined;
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
     *   display name: 'IsSafetyMonitored'
     */
    readonly isSafetyMonitored: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedTimestamp'
     */
    readonly lastUpdatedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathId'
     */
    readonly pathId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PathName'
     */
    readonly pathName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunwayDesignator'
     */
    readonly runwayDesignator: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApproachPath, ApproachPath.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApproachPath.Props = keyof ApproachPath.Props,
  > = $Osdk.Instance<ApproachPath, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApproachPath.Props = keyof ApproachPath.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApproachPath extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApproachPath';
  primaryKeyApiName: 'pathId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApproachPath.ObjectSet;
    props: ApproachPath.Props;
    linksType: ApproachPath.Links;
    strictProps: ApproachPath.StrictProps;
    requiredProps: 'pathId';
    apiName: 'ApproachPath';
    description: 'A designated approach or descent path for aircraft arriving at or departing from an airport or airfield.';
    displayName: 'Approach Path';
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
      airCorridor: $ObjectMetadata.Link<AirCorridor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pathId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CorridorId'
       */
      corridorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSafetyMonitored'
       */
      isSafetyMonitored: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedTimestamp'
       */
      lastUpdatedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathId'
       */
      pathId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathName'
       */
      pathName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunwayDesignator'
       */
      runwayDesignator: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ApproachPath';
    status: 'ACTIVE';
    titleProperty: 'pathId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApproachPath = {
  type: 'object',
  apiName: 'ApproachPath',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pathId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApproachPath',
  },
} satisfies ApproachPath & { internalDoNotUseMetadata: { rid: string } } as ApproachPath;
