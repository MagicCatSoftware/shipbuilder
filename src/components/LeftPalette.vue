<template>
  <div class="small">
    Click a block to add it as a child of the selected node.
  </div>

  <div class="hr"></div>

  <div class="btnRow">
    <button
      v-for="b in store.library"
      :key="b.label"
      class="btn"
      @click="add(b)"
      title="Add as child"
    >
      + {{ b.label }}
    </button>
  </div>

  <div class="hr"></div>

  <div class="small">
    Selected parent: <span class="pill">{{ store.selectedNode?.name || store.selectedNodeId }}</span>
  </div>
</template>

<script setup>
import { useBuilderStore } from "../store/builder.js";
const store = useBuilderStore();

function add(block) {
  store.addChild(store.selectedNodeId, block);
}
</script>
