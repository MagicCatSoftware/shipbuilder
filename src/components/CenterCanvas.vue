<template>
  <div class="canvasWrap">
    <div class="panelHeader" style="border:1px solid var(--border); border-radius: var(--radius); background: rgba(255,255,255,0.03);">
      <h3 style="margin:0;">{{ title }}</h3>
      <div class="btnRow">
        <button class="btn danger" @click="del" :disabled="!canDelete">Delete Node</button>
      </div>
    </div>

    <div v-if="store.activeTab==='canvas'" class="canvasPanel">
      <RuntimeRenderer
        :blueprint="store.blueprint"
        :runtime="runtime"
        :selectedNodeId="store.selectedNodeId"
        :onSelectNode="store.selectNode"
        :hooks="hooks"
      />
    </div>

    <div v-else-if="store.activeTab==='flows'" class="canvasPanel">
      <FlowEditor />
    </div>

    <div v-else class="canvasPanel">
      <div class="small" style="margin-bottom: 10px;">
        Preview uses the same runtime, but selection is disabled.
      </div>
      <RuntimeRenderer
        :blueprint="store.blueprint"
        :runtime="runtime"
        :hooks="hooks"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useBuilderStore } from "../store/builder.js";
import RuntimeRenderer from "../runtime/RuntimeRenderer.vue";
import { createDataRuntime } from "../runtime/dataRuntime.js";
import FlowEditor from "./FlowEditor.vue";

const store = useBuilderStore();

// Shared runtime so you can click button flows and see data update live
const runtime = createDataRuntime(store.blueprint.data);

const hooks = {
  navigate: (to) => alert(`Navigate (MVP): ${to}`),
  apiCall: async ({ name, params }) => {
    // Placeholder for real exported app API calls
    return { ok: true, name, params, at: new Date().toISOString() };
  }
};

const title = computed(() => {
  const n = store.selectedNode;
  return n ? `Canvas • Selected: ${n.name} (${n.tag})` : "Canvas";
});

const canDelete = computed(() => store.selectedNodeId !== store.currentPage.rootNodeId);

function del() {
  store.deleteNode(store.selectedNodeId);
}
</script>
