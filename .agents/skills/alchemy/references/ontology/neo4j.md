<!-- source: https://alchemy.run/ontology/neo4j
     upstream: website/src/content/docs/ontology/neo4j.mdx
     alchemy 2.0.0-beta.88 @ 51c5efb -->

# Neo4j

> Keep an ontology's facts as a graph in Neo4j, over its Query API: a server you run, or Neo4j Aura.

Neo4j is a graph database that speaks Cypher. An ontology's [graph store](/ontology/graph-database) reaches it over HTTP, so it runs from any runtime, a Cloudflare Worker included.

## Provide the store

`PropertyGraph.Neo4j` reaches Neo4j over its Query API: a server you run (5.19 or later), or Neo4j Aura.

```typescript title="src/BankStore.ts"
export const BankStore = PropertyGraph.Store(BankOntology).pipe(
  Layer.provide(
    PropertyGraph.Neo4j({
      url: "https://abc123.databases.neo4j.io",
      user: "neo4j",
      password: Config.Redacted("NEO4J_PASSWORD"),
    }),
  ),
);
```

To reach Neo4j over Bolt instead, use `OntologyBolt.Database`, as [Memgraph](/ontology/memgraph) does.
