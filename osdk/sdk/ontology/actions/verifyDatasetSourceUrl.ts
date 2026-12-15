import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDatasetSourceUrl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionStatus: {
      displayName: 'CollectionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updateFrequency: {
      displayName: 'UpdateFrequency';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Checks the sourceUrl of a catalog entry for a 2xx HTTP response and updates collectionStatus and lastVerifiedAt accordingly.
   */
  export interface Params {
    readonly collectionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updateFrequency?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks the sourceUrl of a catalog entry for a 2xx HTTP response and updates collectionStatus and lastVerifiedAt accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDatasetSourceUrl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDatasetSourceUrl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks the sourceUrl of a catalog entry for a 2xx HTTP response and updates collectionStatus and lastVerifiedAt accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [collectionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [updateFrequency]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyDatasetSourceUrl extends ActionDefinition<verifyDatasetSourceUrl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDatasetSourceUrl';
    description: 'Checks the sourceUrl of a catalog entry for a 2xx HTTP response and updates collectionStatus and lastVerifiedAt accordingly.';
    displayName: 'Verify Dataset Source URL';
    modifiedEntities: {
      DatasetCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDatasetSourceUrl.ParamsDefinition;
    rid: 'ri.action.verify-dataset-source-url';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-dataset-source-url';

    signatures: verifyDatasetSourceUrl.Signatures;
  };
  apiName: 'verifyDatasetSourceUrl';
  type: 'action';
  unsanitizedApiName: 'verify-dataset-source-url';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDatasetSourceUrl: verifyDatasetSourceUrl = {
  apiName: 'verifyDatasetSourceUrl',
  type: 'action',
  unsanitizedApiName: 'verify-dataset-source-url',
  osdkMetadata: $osdkMetadata,
};
