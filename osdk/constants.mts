export const REPO_FULL_NAME = "cloud-itonami/app-itonami-marketer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-marketer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketermarketstatistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarketer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marketer Market Statistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for collecting, normalizing, and analyzing global market statistics across classification systems (ISIC, COFOG, CPC) with observation-fact separation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketer-market-statistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatasetCatalogEntry": "entityId",
  "ObservationFact": "entityId",
  "ClassificationDimension": "entityId",
  "AggregationResult": "entityId",
  "CatalogReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-dataset-source-url": {
    "objectType": "DatasetCatalogEntry",
    "primaryKey": "entityId"
  },
  "normalize-observation-dimensions": {
    "objectType": "ObservationFact",
    "primaryKey": "entityId"
  },
  "compute-olap-aggregation": {
    "objectType": "AggregationResult",
    "primaryKey": "entityId"
  },
  "generate-catalog-report": {
    "objectType": "CatalogReport",
    "primaryKey": "entityId"
  },
  "register-classification-dimension": {
    "objectType": "ClassificationDimension",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
