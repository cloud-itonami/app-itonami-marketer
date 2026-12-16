<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-marketer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-marketer-v1`
- **Display Name**: Marketer Market Statistics Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `marketerMarketStatisticsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `marketerMarketStatisticsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `DatasetCatalogEntry` (PK: `entityId`) — A registered dataset in the catalog.edn source-of-truth, tracking metadata about official statistical sources (World Bank, OECD, IMF, UN, etc.) including URL validation status and
- `ObservationFact` (PK: `entityId`) — A single observed data point from a statistical dataset, representing a measured value for a specific country, time period, and classification dimension.
- `ClassificationDimension` (PK: `entityId`) — A normalized classification dimension used to categorize observations, supporting multiple systems (ISIC/NAICS/NACE for industry, COFOG for government spending, CPC/HS for products
- `AggregationResult` (PK: `entityId`) — An OLAP aggregation computed across observations, supporting cross-tabulations by country, industry, age, and product with trend, share, and comparison analyses.
- `CatalogReport` (PK: `entityId`) — A generated report summarizing the current state of the dataset catalog, including validation results, coverage gaps, and dataset health metrics.
