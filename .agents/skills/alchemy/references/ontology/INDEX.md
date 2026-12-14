# ontology index

35 pages. Say what the words of your business mean, once. Define classes and properties over your Domain model, and derive SQL tables and views, a lake, a property graph and a catalog's glossary from the definitions.

| Page | File | Covers |
| --- | --- | --- |
| Ontology | `_overview.md` | Say what the words of your business mean, once. Define classes and properties over your Domain model, and derive SQL tables and views, a lake, a property graph and a catalog's glossary from the definitions. |
| Aurora DSQL | `aurora-dsql.md` | Keep an ontology's facts in Amazon Aurora DSQL. A Function signs in with its IAM identity, and the store asks for its indexes the way DSQL makes them. |
| BigQuery | `bigquery.md` | Keep an ontology's facts in BigQuery. Rows are streamed into one table of a dataset, and the tables and class views are views BigQuery answers over it. |
| Class | `class.md` | A class is a kind of thing. Name one, say what it is a kind of, define it with an expression over properties, or state rules every member must keep. |
| ClickHouse | `clickhouse.md` | Keep an ontology's facts in ClickHouse, over its HTTP interface: ClickHouse Cloud, or a server you run. |
| Cloud Spanner | `cloud-spanner.md` | Keep an ontology's facts in Google Cloud Spanner. The store keeps the same tables, columns and views, and makes them in one schema change. |
| Data catalog | `data-catalog.md` | Publish what an ontology's words mean to the catalog people search. A term per class and property, each carrying the definition the store evaluates. |
| Data lake on AWS | `data-lake-aws.md` | Keep an ontology's data lake on AWS. Write its rows to an Iceberg table of an S3 table bucket, ask Athena what it holds, and describe it in the Glue Data Catalog's business glossary. |
| Data lake on Cloudflare | `data-lake-cloudflare.md` | Keep an ontology's data lake on Cloudflare. Rows go through a Pipelines stream into an Iceberg table of an R2 Data Catalog. |
| Data lake | `data-lake.md` | Keep an ontology's facts in a lake. Every statement is a row of one append-only table, and the same tables and class views are views over it, so nothing is ever overwritten. |
| Data warehouse | `data-warehouse.md` | Keep an ontology's facts in a data warehouse. Every statement is a row of one table in a data warehouse, and the same tables and class views are views the warehouse answers over it. |
| DataHub | `datahub.md` | Publish what an ontology's words mean to DataHub's business glossary, through the REST API of its metadata service. |
| Google Dataplex | `dataplex.md` | Publish what an ontology's words mean to a business glossary of Dataplex Universal Catalog on Google Cloud. |
| Datatype | `datatype.md` | A property's values are described by an Effect Schema. Which schemas a range can be, how checks become conditions in a query, and what happens to a check a store has no words for. |
| Amazon DataZone | `datazone.md` | Publish what an ontology's words mean to a business glossary of an Amazon DataZone domain, where its people search for data. |
| Facts | `facts.md` | State an ontology's properties from a Domain model's events. A Facts.Projection writes each property as its events arrive, reads what only a view can add up, and backfills from history. |
| AWS Glue | `glue.md` | Publish what an ontology's words mean to the AWS Glue Data Catalog's business glossary: a term per class and property. |
| Graph database | `graph-database.md` | Keep an ontology's facts as a property graph in any database that speaks openCypher. Individuals are nodes labelled with their classes, and properties are edges and node properties. |
| Ontology | `graph.md` | Gather classes and properties into one ontology. It names the store that keeps its facts, carries the rules for who may read, and gives every term an address. |
| In memory | `in-memory.md` | Keep an ontology's facts in memory. Ontology.MemoryStore evaluates every expression, needs no database, and is what tests run on. |
| Memgraph | `memgraph.md` | Keep an ontology's facts as a graph in Memgraph, or any other database that speaks Bolt. |
| Neo4j | `neo4j.md` | Keep an ontology's facts as a graph in Neo4j, over its Query API: a server you run, or Neo4j Aura. |
| Neon | `neon.md` | Keep an ontology's facts in a Neon Postgres branch. The store makes its tables and views there, and each Neon branch keeps its own copy of the facts. |
| Amazon Neptune | `neptune.md` | Keep an ontology's facts as a graph in Amazon Neptune: a Neptune Analytics graph, or a Neptune database cluster in your VPC. |
| Exporting OWL | `owl.md` | An ontology's expressions are OWL 2's. Print a term as the sentence it is, and export the whole ontology as functional syntax or Turtle for the tools that read OWL. |
| PlanetScale | `planetscale.md` | Keep an ontology's facts in PlanetScale, in Postgres or in MySQL. The store speaks whichever the database does. |
| Property | `property.md` | A property is what can be said of a thing. Declare its domain and range, say how many values it has, derive it from other properties, and name the events that state it. |
| Reading and access rules | `reading.md` | Read an ontology on behalf of whoever is calling. A rule per kind of thing says which individuals a caller may read, and it is applied inside the query. |
| Amazon Redshift | `redshift.md` | Keep an ontology's facts in Amazon Redshift, on a Serverless workgroup or a provisioned cluster, over the Redshift Data API. |
| Relational database | `relational-database.md` | Keep an ontology's facts in Postgres, MySQL, SQLite or Cloud Spanner. Each kind of thing is a table, each single-valued property a column, and each defined class a view anything that speaks SQL can query. |
| Snowflake | `snowflake.md` | Keep an ontology's facts in Snowflake, over its SQL API, signed in with a programmatic access token. |
| SQLite | `sqlite.md` | Keep a small or per-tenant ontology in SQLite, in a Durable Object, Cloudflare D1 or Turso. |
| Store | `store.md` | A store keeps an ontology's facts and answers its expressions. State and take back facts, list a class's members, follow a property, and find what breaks the ontology's rules. |
| Unity Catalog | `unity-catalog.md` | Register an ontology's lake in Unity Catalog, with each definition kept as a property of the table. |
| What is an ontology? | `what-is-an-ontology.md` | The concepts of an ontology: individuals, classes, properties, defined classes, facts and rules, and how one definition of a business's words lays out every store that holds its data. |
