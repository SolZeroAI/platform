// postgres.js returns COUNT as an int8 string. The cast lives in dialect.ts.

const COUNT_CALL = /count\s*\(/i

const MESSAGE =
  "postgres.js returns COUNT as an int8 string. Use countStar() from packages/api/src/server/effect/db/dialect.ts. On a control-plane store that is controlPlaneSql(handle).countStar(). For COUNT(DISTINCT column), use countDistinct() in that same file."

function sqlTagName(tag) {
  if (tag.type === "Identifier") {
    return tag.name
  }

  if (tag.type === "TSInstantiationExpression" && tag.expression.type === "Identifier") {
    return tag.expression.name
  }

  return undefined
}

function templateText(quasi) {
  return quasi.quasis.map((part) => part.value.cooked ?? part.value.raw).join("")
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow raw drizzle count() aggregates. Use dialect.ts countStar.",
    },
    schema: [],
    messages: { rawCount: MESSAGE },
  },
  create(context) {
    return {
      TaggedTemplateExpression(node) {
        if (context.filename.endsWith("packages/api/src/server/effect/db/dialect.ts")) {
          return
        }

        if (sqlTagName(node.tag) !== "sql") {
          return
        }

        if (COUNT_CALL.test(templateText(node.quasi))) {
          context.report({ node, messageId: "rawCount" })
        }
      },
    }
  },
}

const plugin = {
  meta: { name: "solzero-correct" },
  rules: { "no-raw-count": rule },
}

export default plugin
