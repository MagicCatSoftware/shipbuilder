<template>
  <div class="topbar">
    <div class="brand">
      <strong>ShipBuilder</strong>
      <span class="badge">No-Code • Vue 3</span>
    </div>

    <div class="btnRow">
      <div class="tabs">
        <div class="tab" :class="{active: store.activeTab==='canvas'}" @click="store.setActiveTab('canvas')">Canvas</div>
        <div class="tab" :class="{active: store.activeTab==='flows'}" @click="store.setActiveTab('flows')">Flows</div>
        <div class="tab" :class="{active: store.activeTab==='preview'}" @click="store.setActiveTab('preview')">Preview</div>
      </div>
      <button class="btn" @click="store.openJsonModal('Compiled Blueprint (JSON)')">Compile</button>
    </div>
  </div>
</template>

<script setup>
import { useBuilderStore } from "../store/builder.js";
const store = useBuilderStore();
</script>
