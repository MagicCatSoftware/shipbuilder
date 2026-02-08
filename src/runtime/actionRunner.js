import { getByPath, setByPath, resolveTemplate } from "../lib/binding.js";

export async function runFlow({ flow, runtime, ctx, hooks }) {
  for (const step of flow.steps || []) {
    // Steps are “no-code actions”
    await runStep({ step, runtime, ctx, hooks });
  }
}

async function runStep({ step, runtime, ctx, hooks }) {
  const type = step?.type;

  if (type === "vars.set") {
    const path = step.args?.path;
    const value = interpolate(step.args?.value, ctx);
    setByPath(runtime.state, path, value);
    return;
  }

  if (type === "data.append") {
    const path = step.args?.path;
    const value = interpolate(step.args?.value, ctx);
    runtime.append(path, value);
    return;
  }

  if (type === "dom.alert") {
    alert(String(interpolate(step.args?.message ?? "Hello", ctx)));
    return;
  }

  if (type === "navigate") {
    const to = String(interpolate(step.args?.to ?? "/", ctx));
    hooks?.navigate?.(to);
    return;
  }

  if (type === "api.call") {
    // placeholder: hook to backend
    const res = await hooks?.apiCall?.({
      name: step.args?.name,
      params: interpolate(step.args?.params || {}, ctx)
    });
    if (step.args?.storeTo) {
      setByPath(runtime.state, step.args.storeTo, res);
    }
    return;
  }

  // Unknown action types are ignored (safe-by-default)
}

function interpolate(value, ctx) {
  if (typeof value === "string") return resolveTemplate(value, ctx);
  if (Array.isArray(value)) return value.map((x) => interpolate(x, ctx));
  if (value && typeof value === "object") {
    const out = {};
    for (const k of Object.keys(value)) out[k] = interpolate(value[k], ctx);
    return out;
  }
  return value;
}
