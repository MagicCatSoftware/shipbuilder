<template>
  <div style="padding: 10px 10px 12px;">
    <TreeItem :node-id="rootId" :depth="0" />
  </div>
</template>

<script setup>
import { computed, defineComponent } from "vue";
import { useBuilderStore } from "../store/builder.js";

const store = useBuilderStore();
const rootId = computed(() => store.currentPage.rootNodeId);

const TreeItem = defineComponent({
  name: "TreeItem",
  props: {
    nodeId: { type: String, required: true },
    depth: { type: Number, required: true }
  },
  setup(props) {
    const node = computed(() => store.nodes[props.nodeId]);

    function select() {
      store.selectNode(props.nodeId);
    }

    return { node, select };
  },
  template: `
    <div v-if="node">
      <div
        class="treeItem"
        :class="{ active: node.id === $store?.selectedNodeId }"
        :style="{ paddingLeft: (depth * 12) + 'px' }"
        @click="select"
      >
        <span class="pill">{{ node.tag }}</span>
        <span>{{ node.name || node.id }}</span>
      </div>

      <TreeItem
        v-for="cid in node.children || []"
        :key="cid"
        :node-id="cid"
        :depth="depth + 1"
      />
    </div>
  `
});
</script>

