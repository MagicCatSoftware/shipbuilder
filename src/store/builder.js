import { defineStore } from "pinia";
import { makeSeedBlueprint } from "../seed/seedBlueprint.js";
import { uid } from "../lib/uid.js";
import { deepClone } from "../lib/deepClone.js";
import { validateBlueprint } from "../lib/validateBlueprint.js";

const DEFAULT_LIBRARY = [
  { label: "Container", tag: "div", props: {}, styles: { padding: "12px" } },
  { label: "Text", tag: "p", props: { text: "Text..." }, styles: { margin: "0" } },
  { label: "Heading", tag: "h2", props: { text: "Heading..." }, styles: { margin: "0" } },
  { label: "Button", tag: "button", props: { text: "Button" }, styles: { padding: "10px 12px", borderRadius: "12px" } },
  { label: "Image", tag: "img", props: { src: "https://picsum.photos/seed/shipbuilder/640/360", alt: "image" }, styles: { width: "100%", borderRadius: "12px" } },
  { label: "Input", tag: "input", props: { placeholder: "Type..." }, styles: { padding: "10px 12px", borderRadius: "12px", width: "100%" } }
];

export const useBuilderStore = defineStore("builder", {
  state: () => ({
    blueprint: makeSeedBlueprint(),
    selectedNodeId: "node_root",
    activeTab: "canvas", // canvas | flows | preview
    library: DEFAULT_LIBRARY,
    ui: { jsonModalOpen: false, jsonModalTitle: "Blueprint JSON" }
  }),

  getters: {
    currentPage(state) {
      return state.blueprint.pages[0];
    },
    nodes(state) {
      return state.blueprint.nodes;
    },
    selectedNode(state) {
      return state.blueprint.nodes[state.selectedNodeId] || null;
    }
  },

  actions: {
    setActiveTab(tab) {
      this.activeTab = tab;
    },

    selectNode(nodeId) {
      if (this.blueprint.nodes[nodeId]) this.selectedNodeId = nodeId;
    },

    openJsonModal(title = "Blueprint JSON") {
      this.ui.jsonModalTitle = title;
      this.ui.jsonModalOpen = true;
    },

    closeJsonModal() {
      this.ui.jsonModalOpen = false;
    },

    addChild(parentId, block) {
      const parent = this.blueprint.nodes[parentId];
      if (!parent) return;

      const id = uid("node_");
      this.blueprint.nodes[id] = {
        id,
        tag: block.tag,
        name: block.label,
        props: deepClone(block.props || {}),
        styles: deepClone(block.styles || {}),
        children: []
      };

      parent.children = parent.children || [];
      parent.children.push(id);
      this.selectedNodeId = id;
    },

    deleteNode(nodeId) {
      if (nodeId === this.currentPage.rootNodeId) return;

      // remove from parent children
      const parentId = this.findParentId(nodeId);
      if (parentId) {
        const p = this.blueprint.nodes[parentId];
        p.children = (p.children || []).filter((id) => id !== nodeId);
      }

      // remove recursively
      const toDelete = [];
      const walk = (id) => {
        toDelete.push(id);
        const n = this.blueprint.nodes[id];
        (n?.children || []).forEach(walk);
      };
      walk(nodeId);
      toDelete.forEach((id) => {
        // remove flows attached to this node
        this.blueprint.flows = this.blueprint.flows.filter((f) => f.nodeId !== id);
        delete this.blueprint.nodes[id];
      });

      this.selectedNodeId = parentId || this.currentPage.rootNodeId;
    },

    findParentId(nodeId) {
      const nodes = this.blueprint.nodes;
      for (const id of Object.keys(nodes)) {
        const n = nodes[id];
        if ((n.children || []).includes(nodeId)) return id;
      }
      return null;
    },

    updateNodeProps(nodeId, patch) {
      const n = this.blueprint.nodes[nodeId];
      if (!n) return;
      n.props = { ...(n.props || {}), ...patch };
    },

    updateNodeStyles(nodeId, patch) {
      const n = this.blueprint.nodes[nodeId];
      if (!n) return;
      n.styles = { ...(n.styles || {}), ...patch };
    },

    renameNode(nodeId, name) {
      const n = this.blueprint.nodes[nodeId];
      if (n) n.name = name;
    },

    // FLOW editing
    ensureFlowFor(nodeId, triggerType = "click") {
      let f = this.blueprint.flows.find((x) => x.nodeId === nodeId && x.trigger?.type === triggerType);
      if (!f) {
        f = { id: uid("flow_"), nodeId, trigger: { type: triggerType }, steps: [] };
        this.blueprint.flows.push(f);
      }
      return f;
    },

    addFlowStep(flowId, step) {
      const f = this.blueprint.flows.find((x) => x.id === flowId);
      if (!f) return;
      f.steps.push(step);
    },

    deleteFlow(flowId) {
      this.blueprint.flows = this.blueprint.flows.filter((f) => f.id !== flowId);
    },

    // “Compile” for UI: validate + export JSON (your backend compile will zip this + runtime)
    compileToJsonString() {
      const copy = deepClone(this.blueprint);
      const validation = validateBlueprint(copy);
      if (!validation.ok) {
        return JSON.stringify({ error: "Blueprint invalid", issues: validation.issues }, null, 2);
      }
      return JSON.stringify(copy, null, 2);
    }
  }
});
