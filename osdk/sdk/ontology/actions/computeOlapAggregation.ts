import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeOlapAggregation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregationType: {
      displayName: 'AggregationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    groupByDimensions: {
      displayName: 'GroupByDimensions';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parquetPath: {
      displayName: 'ParquetPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resultRowCount: {
      displayName: 'ResultRowCount';
      multiplicity: false;
      nullable: false;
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
   * Creates a new aggregation by grouping observations by selected dimensions and computing cross-tabulation, trend, or share metrics.
   */
  export interface Params {
    readonly aggregationType: ActionParam.PrimitiveType<'string'>;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupByDimensions: ActionParam.PrimitiveType<'string'>;

    readonly parquetPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultRowCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new aggregation by grouping observations by selected dimensions and computing cross-tabulation, trend, or share metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeOlapAggregation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeOlapAggregation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new aggregation by grouping observations by selected dimensions and computing cross-tabulation, trend, or share metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} groupByDimensions
 * @param {ActionParam.PrimitiveType<"string">} [parquetPath]
 * @param {ActionParam.PrimitiveType<"integer">} resultRowCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeOlapAggregation extends ActionDefinition<computeOlapAggregation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeOlapAggregation';
    description: 'Creates a new aggregation by grouping observations by selected dimensions and computing cross-tabulation, trend, or share metrics.';
    displayName: 'Compute OLAP Aggregation';
    modifiedEntities: {
      AggregationResult: {
        created: true;
        modified: false;
      };
    };
    parameters: computeOlapAggregation.ParamsDefinition;
    rid: 'ri.action.compute-olap-aggregation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-olap-aggregation';

    signatures: computeOlapAggregation.Signatures;
  };
  apiName: 'computeOlapAggregation';
  type: 'action';
  unsanitizedApiName: 'compute-olap-aggregation';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeOlapAggregation: computeOlapAggregation = {
  apiName: 'computeOlapAggregation',
  type: 'action',
  unsanitizedApiName: 'compute-olap-aggregation',
  osdkMetadata: $osdkMetadata,
};
