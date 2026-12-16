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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classificationCode: {
      displayName: 'ClassificationCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classificationSystem: {
      displayName: 'ClassificationSystem';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observationPeriod: {
      displayName: 'ObservationPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedValue: {
      displayName: 'ObservedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Applies normalization rules to map raw classification codes from source datasets into the canonical dimension codes, handling system aliasing (e.g., IPQC to ISIC) and age band stan
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly classificationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly classificationSystem?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observationPeriod: ActionParam.PrimitiveType<'string'>;

    readonly observedValue: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies normalization rules to map raw classification codes from source datasets into the canonical dimension codes, handling system aliasing (e.g., IPQC to ISIC) and age band stan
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
 * Applies normalization rules to map raw classification codes from source datasets into the canonical dimension codes, handling system aliasing (e.g., IPQC to ISIC) and age band stan
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [classificationCode]
 * @param {ActionParam.PrimitiveType<"string">} [classificationSystem]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"string">} observationPeriod
 * @param {ActionParam.PrimitiveType<"double">} observedValue
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface normalizeObservationDimensions extends ActionDefinition<normalizeObservationDimensions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'normalizeObservationDimensions';
    description: 'Applies normalization rules to map raw classification codes from source datasets into the canonical dimension codes, handling system aliasing (e.g., IPQC to ISIC) and age band stan';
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
