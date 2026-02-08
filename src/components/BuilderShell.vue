<template>
  <div class="shell">
    <TopBar />

    <div class="main">
      <div class="panel">
        <div class="panelHeader">
          <h3>Palette</h3>
          <span class="pill">dragless MVP</span>
        </div>
        <div class="panelBody">
          <LeftPalette />
          <div class="hr"></div>
          <div class="panelHeader" style="padding:0;border:none;background:none;">
            <h3 style="margin:0;">Tree</h3>
          </div>
          <div class="panelBody" style="padding:0;">
            <TreeView />
          </div>
        </div>
      </div>

      <CenterCanvas />

      <div class="panel">
        <div class="panelHeader">
          <h3>Inspector</h3>
          <span class="pill">{{ store.selectedNode?.tag || "—" }}</span>
        </div>
        <div class="panelBody">
          <RightInspector />
        </div>
      </div>
    </div>

    <JsonModal
      v-if="store.ui.jsonModalOpen"
      :title="store.ui.jsonModalTitle"
      :json="store.compileToJsonString()"
      @close="store.closeJsonModal()"
    />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useBuilderStore } from "../store/builder.js";
import TopBar from "./TopBar.vue";
import LeftPalette from "./LeftPalette.vue";
import CenterCanvas from "./CenterCanvas.vue";
import RightInspector from "./RightInspector.vue";
import TreeView from "./TreeView.vue";
import JsonModal from "./JsonModal.vue";

const store = useBuilderStore();
</script>
