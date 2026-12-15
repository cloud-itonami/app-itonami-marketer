import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCatalogReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    reportOutput: {
      displayName: 'ReportOutput';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalEntries: {
      displayName: 'TotalEntries';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unreachableCount: {
      displayName: 'UnreachableCount';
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
    verifiedCount: {
      displayName: 'VerifiedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Runs the catalog-report script to produce a point-in-time summary of dataset verification status across all catalog entries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportOutput?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalEntries: ActionParam.PrimitiveType<'integer'>;

    readonly unreachableCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the catalog-report script to produce a point-in-time summary of dataset verification status across all catalog entries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCatalogReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCatalogReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the catalog-report script to produce a point-in-time summary of dataset verification status across all catalog entries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reportOutput]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalEntries
 * @param {ActionParam.PrimitiveType<"integer">} [unreachableCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} verifiedCount
 */
export interface generateCatalogReport extends ActionDefinition<generateCatalogReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCatalogReport';
    description: 'Runs the catalog-report script to produce a point-in-time summary of dataset verification status across all catalog entries.';
    displayName: 'Generate Catalog Report';
    modifiedEntities: {
      CatalogReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCatalogReport.ParamsDefinition;
    rid: 'ri.action.generate-catalog-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-catalog-report';

    signatures: generateCatalogReport.Signatures;
  };
  apiName: 'generateCatalogReport';
  type: 'action';
  unsanitizedApiName: 'generate-catalog-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCatalogReport: generateCatalogReport = {
  apiName: 'generateCatalogReport',
  type: 'action',
  unsanitizedApiName: 'generate-catalog-report',
  osdkMetadata: $osdkMetadata,
};
