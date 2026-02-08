<template>
  <div v-if="!node" class="small">Select a node, then add flows/actions.</div>

  <template v-else>
    <div class="panelHeader" style="padding:0;border:none;background:none;margin-bottom:10px;">
      <h3 style="margin:0;">Flows for: {{ node.name }} <span class="pill">{{ node.tag }}</span></h3>
    </div>

    <div class="btnRow" style="margin-bottom:10px;">
      <button class="btn primary" @click="createClickFlow">+ On Click Flow</button>
    </div>

    <div v-if="flows.length===0" class="small">
      No flows yet. Add one, then add steps (actions).
    </div>

    <div v-for="f in flows" :key="f.id" style="border:1px solid var(--border); border-radius:14px; padding:12px; margin-bottom:10px; background:rgba(255,255,255,0.02);">
      <div class="btnRow" style="justify-content:space-between;">
        <div class="small">
          <span class="pill">{{ f.trigger.type }}</span>
          <span style="margin-left:8px;">Flow: {{ f.id }}</span>
        </div>
        <button class="btn danger" @click="store.deleteFlow(f.id)">Delete</button>
      </div>

      <div class="hr"></div>

      <div class="small" style="margin-bottom:8px;">Add step:</div>
      <div class="btnRow" style="margin-bottom:10px;">
        <button class="btn" @click="addAppend(f.id)">data.append</button>
        <button class="btn" @click="addAlert(f.id)">dom.alert</button>
        <button class="btn" @click="addSetVar(f.id)">vars.set</button>
        <button class="btn" @click="addApi(f.id)">api.call</button>
      </div>

      <div class="small" v-if="(f.steps||[]).length===0">No steps.</div>

      <ol v-else style="margin:0; padding-left:18px;">
        <li v-for="(s, idx) in f.steps" :key="idx" style="margin-bottom:8px;">
          <span class="pill">{{ s.type }}</span>
          <span style="margin-left:8px; font-family: var(--mono); font-size: 12px;">
            {{ JSON.stringify(s.args || {}) }}
          </span>
        </li>
      </ol>
    </div>

    <div class="small">
      This is the MVP “no-code logic”. Next step is a true node-graph UI (drag connections, branches, conditions).
    </div>
  </template>
</template>

<script setup>
import { computed } from "vue";
import { useBuilderStore } from "../store/builder.js";

const store = useBuilderStore();
const node = computed(() => store.selectedNode);

const flows = computed(() =>
  store.blueprint.flows.filter((f) => f.nodeId === store.selectedNodeId)
);

function createClickFlow() {
  store.ensureFlowFor(store.selectedNodeId, "click");
}

function addAppend(flowId) {
  store.addFlowStep(flowId, {
    type: "data.append",
    args: { path: "cards", value: { title: "Card {{index}}", subtitle: "Added by flow" } }
  });
}

function addAlert(flowId) {
  store.addFlowStep(flowId, {
    type: "dom.alert",
    args: { message: "Hello from ShipBuilder (no code)!" }
  });
}

function addSetVar(flowId) {
  store.addFlowStep(flowId, {
    type: "vars.set",
    args: { path: "vars.lastClickedNode", value: "{{node.id}}" }
  });
}

function addApi(flowId) {
  store.addFlowStep(flowId, {
    type: "api.call",
    args: { name: "demoEndpoint", params: { nodeId: "{{node.id}}" }, storeTo: "vars.lastApiResult" }
  });
}
</script>
