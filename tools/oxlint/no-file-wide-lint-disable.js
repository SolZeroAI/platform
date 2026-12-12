// Flags a disable comment that covers the rest of the file. A next-line disable stays allowed.

const FILE_WIDE_DISABLE = /^\s*(?:oxlint|eslint)-disable(?:-file)?(?:\s|$)/

const MESSAGE =
  "A file-wide oxlint-disable or eslint-disable turns the rest of the file's findings off. Fix the finding, or suppress that one line with oxlint-disable-next-line and a reason."

function isFileWideDisable(value) {
  return FILE_WIDE_DISABLE.test(value)
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow file-wide oxlint-disable and eslint-disable comments.",
    },
    schema: [],
    messages: { fileWide: MESSAGE },
  },
  create(context) {
    return {
      Program() {
        const comments = context.sourceCode.getAllComments()

        for (const comment of comments) {
          if (isFileWideDisable(comment.value)) {
            context.report({ loc: comment.loc, messageId: "fileWide" })
          }
        }
      },
    }
  },
}

const plugin = {
  meta: { name: "solzero-correct" },
  rules: { "no-file-wide-lint-disable": rule },
}

export default plugin
