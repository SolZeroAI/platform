// Effect.tryPromise(() => Promise.all(...)) hides concurrency from
// effect/require-effect-concurrency.

const MESSAGE =
  "Name the concurrency with Effect.forEach or Effect.all. Effect.tryPromise around Promise.all hides that choice from effect/require-effect-concurrency."

function isIdentifier(node, name) {
  return node?.type === "Identifier" && node.name === name
}

function isMemberCall(node, objectName, propertyName) {
  if (node?.type !== "CallExpression" || node.callee.type !== "MemberExpression") {
    return false
  }

  const { callee } = node

  if (callee.computed || callee.property.type !== "Identifier") {
    return false
  }

  return isIdentifier(callee.object, objectName) && callee.property.name === propertyName
}

function isPromiseAll(node) {
  return isMemberCall(node, "Promise", "all")
}

function expressionBody(fn) {
  if (fn?.type !== "ArrowFunctionExpression" && fn?.type !== "FunctionExpression") {
    return undefined
  }

  if (fn.body.type !== "BlockStatement") {
    return fn.body
  }

  const returned = fn.body.body.find((statement) => statement.type === "ReturnStatement")

  return returned?.argument
}

function tryCallback(node) {
  if (!isMemberCall(node, "Effect", "tryPromise")) {
    return undefined
  }

  const argument = node.arguments[0]

  if (argument?.type === "ArrowFunctionExpression" || argument?.type === "FunctionExpression") {
    return argument
  }

  if (argument?.type !== "ObjectExpression") {
    return undefined
  }

  const tryProperty = argument.properties.find((property) => {
    if (property.type !== "Property" || property.computed) {
      return false
    }

    if (property.key.type === "Identifier") {
      return property.key.name === "try"
    }

    return property.key.type === "Literal" && property.key.value === "try"
  })

  return tryProperty?.value
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow Promise.all inside Effect.tryPromise.",
    },
    schema: [],
    messages: { hiddenConcurrency: MESSAGE },
  },
  create(context) {
    return {
      CallExpression(node) {
        const callback = tryCallback(node)

        if (!isPromiseAll(expressionBody(callback))) {
          return
        }

        context.report({ node, messageId: "hiddenConcurrency" })
      },
    }
  },
}

const plugin = {
  meta: { name: "solzero-effect" },
  rules: { "no-promise-all-in-try-promise": rule },
}

export default plugin
