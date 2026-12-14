<!-- source: https://alchemy.run/ontology/dataplex
     upstream: website/src/content/docs/ontology/dataplex.mdx
     alchemy 2.0.0-beta.88 @ 51c5efb -->

# Google Dataplex

> Publish what an ontology's words mean to a business glossary of Dataplex Universal Catalog on Google Cloud.

Dataplex Universal Catalog is Google Cloud's catalog of data and what it means. An ontology fills one of its business glossaries with its own [definitions](/ontology/data-catalog).

## Declare the glossary

`OntologyGCP.Glossary` declares one in Dataplex Universal Catalog:

```typescript title="alchemy.run.ts"
import * as OntologyGCP from "@alchemy.run/ontology/GCP";

yield* OntologyGCP.Glossary(BankOntology, {
  description: "What the bank's words mean.",
});
```

A term added to the ontology is added on the next deploy, and one taken out is deleted.
