// Browser calls to S0Api go through runApi. A few responses are not that JSON contract.

const MESSAGE =
  "Use runApi from apps/web/src/lib/api-client.ts for an S0Api route. fetch stays for the isolate prompt stream (streamSessionPrompt), Better Auth /api/auth/account-info and /api/auth/session-transfer, and the raw YAML workflow export."

const RAW_RESPONSE_MARKERS = ["?stream=1", "/api/auth/account-info", "/api/auth/session-transfer"]

function staticText(node) {
  if (node.type === "Literal" && typeof node.value === "string") {
    return node.value
  }

  if (node.type === "TemplateLiteral") {
    return node.quasis.map((part) => part.value.cooked ?? "").join("")
  }

  return undefined
}

function isS0ApiUrl(url) {
  return url.includes("/api/")
}

function isRawResponseUrl(url) {
  if (url.includes("/api/workflows/") && url.endsWith("/export")) {
    return true
  }

  return RAW_RESPONSE_MARKERS.some((marker) => url.includes(marker))
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow browser fetch of an S0Api route. Use runApi.",
    },
    schema: [],
    messages: { rawFetch: MESSAGE },
  },
  create(context) {
    if (!context.filename.includes("/apps/web/")) {
      return {}
    }

    return {
      CallExpression(node) {
        const callee = node.callee

        if (callee.type !== "Identifier" || callee.name !== "fetch") {
          return
        }

        const url = node.arguments[0] ? staticText(node.arguments[0]) : undefined

        if (url === undefined || !isS0ApiUrl(url) || isRawResponseUrl(url)) {
          return
        }

        context.report({ node, messageId: "rawFetch" })
      },
    }
  },
}

const plugin = {
  meta: { name: "solzero-fetch" },
  rules: { "no-raw-s0-api-fetch": rule },
}

export default plugin
