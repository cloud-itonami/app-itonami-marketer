import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-marketer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatasetCatalogEntry = defineObject({
  apiName: "DatasetCatalogEntry",
  displayName: "Dataset Catalog Entry",
  pluralDisplayName: "Dataset Catalog Entrys",
  description: "A metadata record in catalog.edn representing a single dataset source, with collection status and classification mapping.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetId: str(),
    sourceUrl: str(),
    sourceName: str(),
    updateFrequency: str(),
    collectionStatus: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationFact = defineObject({
  apiName: "ObservationFact",
  displayName: "Observation Fact",
  pluralDisplayName: "Observation Facts",
  description: "A single measured data point (fact) linking a dataset, measure, and dimension values to a numeric result.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetId: str(),
    measureName: str(),
    geoCode: str(),
    periodYear: int(),
    periodQuarter: int(),
    observationValue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationDimension = defineObject({
  apiName: "ClassificationDimension",
  displayName: "Classification Dimension",
  pluralDisplayName: "Classification Dimensions",
  description: "A normalized dimension value from a classification system (ISIC, COFOG, CPC, HS, age_band) used to categorize observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classificationSystem: str(),
    dimensionCode: str(),
    dimensionLabel: str(),
    parentCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAggregationResult = defineObject({
  apiName: "AggregationResult",
  displayName: "Aggregation Result",
  pluralDisplayName: "Aggregation Results",
  description: "A computed OLAP result (cross-tabulation, trend, or share) derived from observation facts grouped by dimensions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aggregationType: str(),
    groupByDimensions: str(),
    resultRowCount: int(),
    computedAt: ts(),
    parquetPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogReport = defineObject({
  apiName: "CatalogReport",
  displayName: "Catalog Report",
  pluralDisplayName: "Catalog Reports",
  description: "A point-in-time report generated by scripts/catalog-report.cljk summarizing the current state of the dataset catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTimestamp: ts(),
    totalEntries: int(),
    verifiedCount: int(),
    unreachableCount: int(),
    reportOutput: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDatasetHasObservations = defineLink({
  apiName: "datasetHasObservations",
  one: {
    object: objDatasetCatalogEntry,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationFact,
    metadata: {
      apiName: "sourceDataset",
      displayName: "sourceDataset",
      pluralDisplayName: "sourceDataset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationUsesDimension = defineLink({
  apiName: "observationUsesDimension",
  one: {
    object: objObservationFact,
    metadata: {
      apiName: "dimensions",
      displayName: "dimensions",
      pluralDisplayName: "dimensions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassificationDimension,
    metadata: {
      apiName: "appliedToObservation",
      displayName: "appliedToObservation",
      pluralDisplayName: "appliedToObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAggregationDerivedFromObservations = defineLink({
  apiName: "aggregationDerivedFromObservations",
  one: {
    object: objAggregationResult,
    metadata: {
      apiName: "sourceObservations",
      displayName: "sourceObservations",
      pluralDisplayName: "sourceObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationFact,
    metadata: {
      apiName: "aggregatedInto",
      displayName: "aggregatedInto",
      pluralDisplayName: "aggregatedInto",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogReportCoversEntries = defineLink({
  apiName: "catalogReportCoversEntries",
  one: {
    object: objCatalogReport,
    metadata: {
      apiName: "coveredEntries",
      displayName: "coveredEntries",
      pluralDisplayName: "coveredEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatasetCatalogEntry,
    metadata: {
      apiName: "reportSource",
      displayName: "reportSource",
      pluralDisplayName: "reportSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyDatasetSourceUrl = defineCreateObjectAction({
  objectType: objDatasetCatalogEntry,
  apiName: "verify-dataset-source-url",
  displayName: "Verify Dataset Source URL",
  description: "Checks the sourceUrl of a catalog entry for a 2xx HTTP response and updates collectionStatus and lastVerifiedAt accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetId: reqStr(),
    sourceUrl: reqStr(),
    sourceName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionNormalizeObservationDimensions = defineCreateObjectAction({
  objectType: objObservationFact,
  apiName: "normalize-observation-dimensions",
  displayName: "Normalize Observation Dimensions",
  description: "Maps raw classification codes from a source dataset to the canonical ClassificationDimension codes (e.g., IPQC to ISIC Rev.5).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetId: reqStr(),
    measureName: reqStr(),
    geoCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeOlapAggregation = defineCreateObjectAction({
  objectType: objAggregationResult,
  apiName: "compute-olap-aggregation",
  displayName: "Compute OLAP Aggregation",
  description: "Creates a new aggregation by grouping observations by selected dimensions and computing cross-tabulation, trend, or share metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aggregationType: reqStr(),
    groupByDimensions: reqStr(),
    resultRowCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCatalogReport = defineCreateObjectAction({
  objectType: objCatalogReport,
  apiName: "generate-catalog-report",
  displayName: "Generate Catalog Report",
  description: "Runs the catalog-report script to produce a point-in-time summary of dataset verification status across all catalog entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTimestamp: reqTs(),
    totalEntries: reqInt(),
    verifiedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterClassificationDimension = defineCreateObjectAction({
  objectType: objClassificationDimension,
  apiName: "register-classification-dimension",
  displayName: "Register Classification Dimension",
  description: "Adds a new dimension value to a classification system, optionally linking it to a parent dimension for hierarchical rollup.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classificationSystem: reqStr(),
    dimensionCode: reqStr(),
    dimensionLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
