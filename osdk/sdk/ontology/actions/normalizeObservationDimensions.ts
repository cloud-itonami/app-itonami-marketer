import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace normalizeObservationDimensions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datasetId: {
      displayName: 'DatasetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    geoCode: {
      displayName: 'GeoCode';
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
    measureName: {
      displayName: 'MeasureName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationValue: {
      displayName: 'ObservationValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    periodQuarter: {
      displayName: 'PeriodQuarter';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    periodYear: {
      displayName: 'PeriodYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Maps raw classification codes from a source dataset to the canonical ClassificationDimension codes (e.g., IPQC to ISIC Rev.5).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geoCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measureName: ActionParam.PrimitiveType<'string'>;

    readonly observationValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly periodQuarter?: ActionParam.PrimitiveType<'integer'> | null;

    readonly periodYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Maps raw classification codes from a source dataset to the canonical ClassificationDimension codes (e.g., IPQC to ISIC Rev.5).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: normalizeObservationDimensions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<normalizeObservationDimensions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Maps raw classification codes from a source dataset to the canonical ClassificationDimension codes (e.g., IPQC to ISIC Rev.5).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geoCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} measureName
 * @param {ActionParam.PrimitiveType<"double">} [observationValue]
 * @param {ActionParam.PrimitiveType<"integer">} [periodQuarter]
 * @param {ActionParam.PrimitiveType<"integer">} [periodYear]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface normalizeObservationDimensions extends ActionDefinition<normalizeObservationDimensions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'normalizeObservationDimensions';
    description: 'Maps raw classification codes from a source dataset to the canonical ClassificationDimension codes (e.g., IPQC to ISIC Rev.5).';
    displayName: 'Normalize Observation Dimensions';
    modifiedEntities: {
      ObservationFact: {
        created: true;
        modified: false;
      };
    };
    parameters: normalizeObservationDimensions.ParamsDefinition;
    rid: 'ri.action.normalize-observation-dimensions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'normalize-observation-dimensions';

    signatures: normalizeObservationDimensions.Signatures;
  };
  apiName: 'normalizeObservationDimensions';
  type: 'action';
  unsanitizedApiName: 'normalize-observation-dimensions';
  osdkMetadata: typeof $osdkMetadata;
}

export const normalizeObservationDimensions: normalizeObservationDimensions = {
  apiName: 'normalizeObservationDimensions',
  type: 'action',
  unsanitizedApiName: 'normalize-observation-dimensions',
  osdkMetadata: $osdkMetadata,
};
