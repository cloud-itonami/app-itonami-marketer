import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DatasetCatalogEntry } from './DatasetCatalogEntry.js';
import type { ClassificationDimension } from './ClassificationDimension.js';
import type { AggregationResult } from './AggregationResult.js';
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

export namespace ObservationFact {
  export type PropertyKeys =
    | 'createdAt'
    | 'datasetId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'geoCode'
    | 'governanceStatus'
    | 'measureName'
    | 'observationValue'
    | 'periodQuarter'
    | 'periodYear'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aggregatedInto: $SingleLinkAccessor<AggregationResult>;
    readonly dimensions: ClassificationDimension.ObjectSet;
    readonly sourceDataset: $SingleLinkAccessor<DatasetCatalogEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatasetId'
     */
    readonly datasetId: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeoCode'
     */
    readonly geoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasureName'
     */
    readonly measureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationValue'
     */
    readonly observationValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeriodQuarter'
     */
    readonly periodQuarter: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeriodYear'
     */
    readonly periodYear: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ObservationFact, ObservationFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationFact.Props = keyof ObservationFact.Props,
  > = $Osdk.Instance<ObservationFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationFact.Props = keyof ObservationFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ObservationFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ObservationFact';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ObservationFact.ObjectSet;
    props: ObservationFact.Props;
    linksType: ObservationFact.Links;
    strictProps: ObservationFact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ObservationFact';
    description: 'A single measured data point (fact) linking a dataset, measure, and dimension values to a numeric result.';
    displayName: 'Observation Fact';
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
      aggregatedInto: $ObjectMetadata.Link<AggregationResult, false>;
      dimensions: $ObjectMetadata.Link<ClassificationDimension, true>;
      sourceDataset: $ObjectMetadata.Link<DatasetCatalogEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatasetId'
       */
      datasetId: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeoCode'
       */
      geoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasureName'
       */
      measureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationValue'
       */
      observationValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodQuarter'
       */
      periodQuarter: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodYear'
       */
      periodYear: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ObservationFact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ObservationFact = {
  type: 'object',
  apiName: 'ObservationFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ObservationFact',
  },
} satisfies ObservationFact & { internalDoNotUseMetadata: { rid: string } } as ObservationFact;
