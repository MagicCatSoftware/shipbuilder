<template>
  <component
    :is="renderRoot"
  />
</template>

<script setup>
import { computed, h } from "vue";
import { resolveTemplate } from "../lib/binding.js";
import { runFlow } from "./actionRunner.js";

const props = defineProps({
  blueprint: { type: Object, required: true },
  pageId: { type: String, default: "" },
  runtime: { type: Object, required: true }, // from createDataRuntime
  selectedNodeId: { type: String, default: "" }, // for editor highlighting
  onSelectNode: { type: Function, default: null }, // editor click-to-select
  hooks: { type: Object, default: () => ({}) } // navigate, apiCall
});

const page = computed(() => {
  const p = props.blueprint.pages.find((x) => x.id === props.pageId) || props.blueprint.pages[0];
  return p;
});

const rootNodeId = computed(() => page.value.rootNodeId);

function buildVNode(nodeId, parentCtx) {
  const n = props.blueprint.nodes[nodeId];
  if (!n) return null;

  // Repeater (no-code data binding)
  if (n.props?.repeat && n.props?.repeatSource) {
    const items = props.runtime.state.data?.[stripDataPrefix(n.props.repeatSource)] || [];
    const children = [];
    for (let i = 0; i < items.length; i++) {
      const itemCtx = { ...parentCtx, item: items[i], index: i };
      for (const childId of n.children || []) {
        children.push(buildVNode(childId, itemCtx));
      }
    }
    return h(n.tag, makeAttrs(n, parentCtx), children.filter(Boolean));
  }

  const children = (n.children || []).map((cid) => buildVNode(cid, parentCtx)).filter(Boolean);
  return h(n.tag, makeAttrs(n, parentCtx), children.length ? children : resolveTextIfNeeded(n, parentCtx));
}

function resolveTextIfNeeded(n, ctx) {
  // Support text via props.text for elements like p/h1/div/button/etc.
  if (typeof n.props?.text === "string") return resolveTemplate(n.props.text, ctx);

  // For input, allow value binding via props.valueText (simple)
  return null;
}

function makeAttrs(n, ctx) {
  const attrs = {};

  // Apply styles
  attrs.style = { ...(n.styles || {}) };

  // Editor: glow + selection
  attrs.class = ["nodeGlow", props.selectedNodeId === n.id ? "nodeSelected" : ""].filter(Boolean);

  // Add event handlers from flows
  const flows = props.blueprint.flows || [];
  const clickFlows = flows.filter((f) => f.nodeId === n.id && f.trigger?.type === "click");
  if (clickFlows.length) {
    attrs.onClick = async (e) => {
      e.stopPropagation();
      // editor selection
      if (props.onSelectNode) props.onSelectNode(n.id);

      // runtime flows
      for (const f of clickFlows) {
        const flowCtx = buildCtx(ctx, n);
        await runFlow({ flow: f, runtime: props.runtime, ctx: flowCtx, hooks: props.hooks });
      }
    };
  } else if (props.onSelectNode) {
    attrs.onClick = (e) => {
      e.stopPropagation();
      props.onSelectNode(n.id);
    };
  }

  // Handle basic props
  if (n.tag === "img") {
    attrs.src = resolveTemplate(n.props?.src || "", ctx);
    attrs.alt = resolveTemplate(n.props?.alt || "", ctx);
  } else if (n.tag === "input") {
    attrs.placeholder = resolveTemplate(n.props?.placeholder || "", ctx);
  }

  // Prevent invalid attributes from leaking: only set safe ones we support in MVP.
  return attrs;
}

function buildCtx(parentCtx, node) {
  return {
    ...parentCtx,
    data: props.runtime.state.data,
    vars: props.runtime.state.vars,
    node
  };
}

function stripDataPrefix(source) {
  // accepts "data.cards" or "cards"
  return source.startsWith("data.") ? source.slice(5) : source;
}

const renderRoot = computed(() => {
  return {
    render() {
      const ctx = { data: props.runtime.state.data, vars: props.runtime.state.vars };
      return buildVNode(rootNodeId.value, ctx);
    }
  };
});
</script>
