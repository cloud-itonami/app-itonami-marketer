import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatasetCatalogEntry = defineObject({
  apiName: "DatasetCatalogEntry",
  displayName: "Dataset Catalog Entry",
  pluralDisplayName: "Dataset Catalog Entrys",
  description: "A registered dataset in the catalog.edn source-of-truth, tracking metadata about official statistical sources (World Bank, OECD, IMF, UN, etc.) including URL validation status and",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceUrl: str(),
    updateFrequency: str(),
    urlValidated: bool(),
    lastValidatedAt: ts(),
    catalogStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationFact = defineObject({
  apiName: "ObservationFact",
  displayName: "Observation Fact",
  pluralDisplayName: "Observation Facts",
  description: "A single observed data point from a statistical dataset, representing a measured value for a specific country, time period, and classification dimension.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedValue: dbl(),
    observationPeriod: str(),
    countryCode: str(),
    classificationCode: str(),
    classificationSystem: str(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationDimension = defineObject({
  apiName: "ClassificationDimension",
  displayName: "Classification Dimension",
  pluralDisplayName: "Classification Dimensions",
  description: "A normalized classification dimension used to categorize observations, supporting multiple systems (ISIC/NAICS/NACE for industry, COFOG for government spending, CPC/HS for products",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dimensionName: str(),
    classificationSystem: str(),
    dimensionCode: str(),
    parentDimensionCode: str(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAggregationResult = defineObject({
  apiName: "AggregationResult",
  displayName: "Aggregation Result",
  pluralDisplayName: "Aggregation Results",
  description: "An OLAP aggregation computed across observations, supporting cross-tabulations by country, industry, age, and product with trend, share, and comparison analyses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aggregationType: str(),
    groupByDimensions: str(),
    resultCount: int(),
    computedAt: ts(),
    isStale: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogReport = defineObject({
  apiName: "CatalogReport",
  displayName: "Catalog Report",
  pluralDisplayName: "Catalog Reports",
  description: "A generated report summarizing the current state of the dataset catalog, including validation results, coverage gaps, and dataset health metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    totalEntries: int(),
    validatedEntries: int(),
    failedEntries: int(),
    coverageRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDatasetContainsObservation = defineLink({
  apiName: "datasetContainsObservation",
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

export const linkObservationClassifiedBy = defineLink({
  apiName: "observationClassifiedBy",
  one: {
    object: objObservationFact,
    metadata: {
      apiName: "classifiedDimensions",
      displayName: "classifiedDimensions",
      pluralDisplayName: "classifiedDimensions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassificationDimension,
    metadata: {
      apiName: "classifiedObservation",
      displayName: "classifiedObservation",
      pluralDisplayName: "classifiedObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAggregationDerivedFrom = defineLink({
  apiName: "aggregationDerivedFrom",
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
      apiName: "derivedAggregation",
      displayName: "derivedAggregation",
      pluralDisplayName: "derivedAggregation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportCoversCatalog = defineLink({
  apiName: "reportCoversCatalog",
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
      apiName: "coveringReport",
      displayName: "coveringReport",
      pluralDisplayName: "coveringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDimensionGroupsAggregation = defineLink({
  apiName: "dimensionGroupsAggregation",
  one: {
    object: objClassificationDimension,
    metadata: {
      apiName: "groupedAggregations",
      displayName: "groupedAggregations",
      pluralDisplayName: "groupedAggregations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAggregationResult,
    metadata: {
      apiName: "groupingDimension",
      displayName: "groupingDimension",
      pluralDisplayName: "groupingDimension",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "marketerMarketStatisticsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "marketerMarketStatisticsGovernedRecords",
      displayName: "marketerMarketStatisticsGovernedRecords",
      pluralDisplayName: "marketerMarketStatisticsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatasetCatalogEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "marketerMarketStatisticsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "marketerMarketStatisticsDomainItems",
      displayName: "marketerMarketStatisticsDomainItems",
      pluralDisplayName: "marketerMarketStatisticsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatasetCatalogEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyDatasetSourceUrl = defineCreateObjectAction({
  objectType: objDatasetCatalogEntry,
  apiName: "verify-dataset-source-url",
  displayName: "Verify Dataset Source URL",
  description: "Checks whether the source URL for a dataset catalog entry returns a 2xx HTTP status and updates the urlValidated and lastValidatedAt properties accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    updateFrequency: reqStr(),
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
  description: "Registers a new classification dimension within a specified system (ISIC, COFOG, CPC, etc.) with optional parent hierarchy and activates it for use in observation normalization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dimensionName: reqStr(),
    classificationSystem: reqStr(),
    dimensionCode: reqStr(),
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
  description: "Applies normalization rules to map raw classification codes from source datasets into the canonical dimension codes, handling system aliasing (e.g., IPQC to ISIC) and age band stan",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observedValue: reqDbl(),
    observationPeriod: reqStr(),
    countryCode: reqStr(),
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
  description: "Computes an OLAP aggregation across observation facts grouped by specified dimensions, producing trend, share, or comparison analysis results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aggregationType: reqStr(),
    groupByDimensions: reqStr(),
    resultCount: reqInt(),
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
  description: "Generates a point-in-time report summarizing dataset catalog health, including validation coverage, failed entries, and overall catalog completeness metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    totalEntries: reqInt(),
    validatedEntries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
