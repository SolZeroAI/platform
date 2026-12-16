---
packages:
  "release:solzero": patch
---

## Restore Isolate prompts on OpenAI-compatible providers

Isolate agents now send an object schema for tools that take no arguments. This lets providers such as LiteLLM accept requests that include these tools.
